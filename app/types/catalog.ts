export type PricingModel = "Free" | "Freemium" | "Paid" | "Limited access";

export interface Tool {
  name: string;
  slug: string;
  websiteUrl: string;
  logoText: string;
  summary: string;
  description: string;
  categories: string[];
  tags: string[];
  pricingModel: PricingModel;
  freePlan: string;
  watermark: string;
  commercialUse: string;
  inputTypes: string[];
  outputUseCases: string[];
  bestFor: string;
  notIdealFor: string;
  chooseIf: string;
  considerAlternativesIf: string;
  outputQuality: string;
  learningCurve: string;
  pros: string[];
  cons: string[];
  alternatives: string[];
  relatedComparisons: string[];
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
}

export interface Category {
  name: string;
  slug: string;
  summary: string;
  tags: string[];
  relatedCollections: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface ComparisonSignal {
  label: string;
  toolA: string;
  toolB: string;
}

export interface Comparison {
  slug: string;
  toolA: string;
  toolB: string;
  summary: string;
  chooseAIf: string;
  chooseBIf: string;
  signals: ComparisonSignal[];
  relatedLinks: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface Collection {
  title: string;
  slug: string;
  summary: string;
  selectionCriteria: string[];
  tools: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface AlternativePage {
  tool: string;
  reasons: Array<{
    title: string;
    copy: string;
    tools: string[];
  }>;
}
