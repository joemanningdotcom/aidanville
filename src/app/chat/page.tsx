import type { Metadata } from "next";
import { ChatApp } from "@/components/chat-app";
import { chatPage } from "@/config/chat";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: chatPage.title,
  description: chatPage.description,
  url: chatPage.url,
});

export default function Page() {
  return <ChatApp />;
}
