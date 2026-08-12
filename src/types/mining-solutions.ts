export type SolutionIcon = "hydro" | "immersion" | "air" | "power";

export type SolutionProduct = {
  id: string;
  name: string;
  image?: string | null;
  href: string;
};

export type SolutionSeries = {
  id: string;
  brandLabel: string;
  title: string;
  image?: string | null;
  href: string;
  products: SolutionProduct[];
};

export type SolutionCategory = {
  id: string;
  title: string;
  description: string;
  icon: SolutionIcon;
  series: SolutionSeries[];
};

export type MiningSolutionsCatalog = {
  categories: SolutionCategory[];
  cta: {
    title: string;
    description: string;
    href: string;
  };
};
