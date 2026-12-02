export interface Industry {
  slug: string;
  name: string;
  title: string;
  description: string;
  heading: string;
  summary: string;
  keywords: string[];
  sections: { heading: string; paragraphs: string[] }[];
  example: {
    leadCount: number;
    conversionPercent: number;
    revenuePerJob: number;
    variableCostPerJob: number;
    monthlyServiceCost: number;
    explanation: string;
  };
  faqs: { question: string; answer: string }[];
  source?: { label: string; url: string };
  articleSlug?: string;
}
