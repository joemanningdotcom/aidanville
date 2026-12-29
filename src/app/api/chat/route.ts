import { NextResponse } from "next/server";
import { chatPage } from "@/config/chat";
import { allowChatRequest, clientIp } from "@/lib/chat-limit";
import {
  chatSystemPrompt,
  groundedChatReply,
  replyIsSafe,
} from "@/lib/chat-knowledge";

const MAX_MESSAGE = 500;
const MAX_HISTORY = 16;
const MAX_TOKENS = 350;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function GET() {
  return NextResponse.json({ message: "Send a chat message with POST." }, { status: 405 });
}

export async function POST(request: Request) {
  if (isCrossSite(request)) {
    return NextResponse.json({ message: chatPage.unavailable }, { status: 403 });
  }

  if (!allowChatRequest(clientIp(request))) {
    console.info("[chat] rate_limited");
    return NextResponse.json({ message: chatPage.rateLimited }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: chatPage.unavailable }, { status: 400 });
  }

  if (userMessageTooLong(payload)) {
    return NextResponse.json({ message: chatPage.tooLong }, { status: 400 });
  }

  const messages = readMessages(payload);
  if (!messages) {
    return NextResponse.json({ message: chatPage.unavailable }, { status: 400 });
  }

  const latest = messages[messages.length - 1];
  if (!latest || latest.role !== "user") {
    return NextResponse.json({ message: chatPage.empty }, { status: 400 });
  }

  const firstReply = messages.filter((message) => message.role === "user").length <= 1;
  const reply = await answer(messages, firstReply);
  return NextResponse.json({ reply, offerLead: true });
}

function userMessageTooLong(payload: unknown): boolean {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return false;
  const raw = (payload as { messages?: unknown }).messages;
  if (!Array.isArray(raw)) return false;
  return raw.some((item) => {
    if (!item || typeof item !== "object") return false;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    return role === "user" && typeof content === "string" && content.trim().length > MAX_MESSAGE;
  });
}

function readMessages(payload: unknown): ChatMessage[] | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
  const raw = (payload as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_HISTORY) return null;

  const messages: ChatMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const trimmed = content.trim();
    const limit = role === "user" ? MAX_MESSAGE : 2000;
    if (!trimmed || trimmed.length > limit) return null;
    messages.push({ role, content: trimmed });
  }
  return messages;
}

async function answer(messages: ChatMessage[], firstReply: boolean): Promise<string> {
  const latest = messages[messages.length - 1]?.content ?? "";
  const fallback = groundedChatReply(latest, firstReply);

  const providers = providerOrder();
  if (providers.length === 0) {
    console.info("[chat] reply fallback");
    return fallback;
  }

  for (const provider of providers) {
    try {
      const reply = await complete(provider, messages);
      if (reply && replyIsSafe(reply)) {
        console.info("[chat] reply model");
        return reply;
      }
    } catch {
      console.info("[chat] provider_failed");
    }
  }

  console.info("[chat] reply fallback");
  return fallback;
}

type Provider = {
  url: string;
  key: string;
  model: string;
};

function providerOrder(): Provider[] {
  const providers: Provider[] = [];
  const xai = envValue("XAI_API_KEY");
  const openai = envValue("OPENAI_API_KEY");
  if (xai) {
    providers.push({
      url: "https://api.x.ai/v1/chat/completions",
      key: xai,
      model: envValue("XAI_CHAT_MODEL") || "grok-3-mini",
    });
  }
  if (openai) {
    providers.push({
      url: "https://api.openai.com/v1/chat/completions",
      key: openai,
      model: envValue("OPENAI_CHAT_MODEL") || "gpt-4o-mini",
    });
  }
  return providers;
}

async function complete(provider: Provider, messages: ChatMessage[]): Promise<string | null> {
  const response = await fetch(provider.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${provider.key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: provider.model,
      max_tokens: MAX_TOKENS,
      temperature: 0.3,
      messages: [{ role: "system", content: chatSystemPrompt() }, ...messages],
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    console.info("[chat] provider_failed");
    return null;
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: unknown } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (typeof content !== "string") return null;
  const trimmed = content.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 2000) : null;
}

function envValue(name: string): string | undefined {
  const value = process.env[name];
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function isCrossSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}
