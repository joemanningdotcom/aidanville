import type { Metadata } from "next";
import { AiHelpTownPage } from "@/components/ai-help-page";
import { aiHelpTown, aiHelpUrl } from "@/config/ai-help";
import { contentPageMetadata } from "@/lib/metadata";

const town = aiHelpTown("san-ramon");

export const metadata: Metadata = contentPageMetadata({
  title: town.title,
  description: town.description,
  url: aiHelpUrl(town.path),
});

export default function SanRamonAiHelpPage() {
  return <AiHelpTownPage town={town} />;
}
