import { site } from "@/config/site";

export const chatPage = {
  path: "/chat",
  url: `${site.canonicalUrl}/chat`,
  title: "Chat with AI Danville",
  description:
    "Ask AI Danville’s assistant about managed websites, local tech, and AI consulting in Danville, Alamo, San Ramon, and the Tri-Valley, including the published fixed prices.",
  siteLink: "Main site",
  assistantName: "AI Danville assistant",
  greeting:
    "Hi. I’m the AI Danville assistant for Joe Manning. He builds websites you can update by email, and he handles the domain, business email, and other everyday tech around Danville. Ask what you have in mind, or tap a question below.",
  placeholder: "Ask about a website, tech, AI, or prices",
  send: "Send",
  sending: "Thinking…",
  reachOut: "Have Joe reach out",
  starters: [
    "What could AI take off my plate?",
    "See fixed prices",
    "Can you build me a website?",
    "I run a local business",
    "Have Joe reach out",
  ],
  leadTitle: "Have Joe reach out",
  leadIntro: "Leave your name, business, email, and a short note. I’ll send it to Joe.",
  leadSubmit: "Send to Joe",
  leadSent: "Got it. Joe will write back shortly.",
  leadError: "That note didn’t go through. You can try again, or email Joe.",
  empty: "Type a question, or tap one of the buttons.",
  tooLong: "Please keep that under 500 characters.",
  rateLimited: "That’s a lot of questions for a few minutes. Wait a bit, or have Joe reach out.",
  unavailable: "I couldn’t answer that just now. You can try again, or have Joe reach out.",
} as const;
