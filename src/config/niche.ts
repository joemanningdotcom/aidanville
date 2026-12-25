export type NicheFaq = {
  question: string;
  answer: string;
};

export type NicheBlock = {
  title: string;
  body: string;
};

/** One business-type starter pack. Prices are phrases from site.ts, not new numbers. */
export type NichePageContent = {
  path: string;
  url: string;
  navLabel: string;
  linkLabel: string;
  crumb: string;
  title: string;
  description: string;
  serviceType: string;
  eyebrow: string;
  headline: string;
  pitch: string;
  intro: readonly string[];
  /** Shown before the automations. Dentists use this for the HIPAA rule. */
  guardrail?: NicheBlock;
  automateTitle: string;
  automateLead: string;
  automations: readonly NicheBlock[];
  botTitle?: string;
  botBody?: string;
  toolsTitle: string;
  toolsLead: string;
  tools: readonly string[];
  valueTitle: string;
  value: readonly string[];
  /** Optional plain labels under the value section. */
  fitGood?: string;
  fitNotYet?: string;
  /** Labeled illustration. Not a quote and not our fee. */
  exampleMath?: {
    title: string;
    formula: string;
    body: string;
  };
  pricingTitle: string;
  pricingLead: string;
  faqs: readonly NicheFaq[];
  nearbyTitle: string;
  nearbyLead: string;
  ctaBody: string;
};
