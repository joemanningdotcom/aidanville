import type { Metadata } from "next";
import { AiHelpHubPage } from "@/components/ai-help-page";
import { aiHelpHub, aiHelpUrl } from "@/config/ai-help";
import { contentPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = contentPageMetadata({
  title: aiHelpHub.title,
  description: aiHelpHub.description,
  url: aiHelpUrl(aiHelpHub.path),
});

export default function AiHelpPage() {
  return <AiHelpHubPage />;
}
