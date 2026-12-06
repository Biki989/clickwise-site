export interface SpiralProject {
  id: string;
  indexLabel: string;
  title: string;
  category:
    | "Web Development"
    | "Web Applications"
    | "E-commerce Solutions"
    | "AI Product Engineering";
  isDemonstration: boolean;
  /**
   * Optional real case study or live URL supplied by the studio owner.
   * Remains null for demonstration slots so no fake project destinations are invented.
   */
  url: string | null;
  previewVariant:
    | "editorial-web"
    | "commerce-grid"
    | "ai-workbench"
    | "webapp-metrics"
    | "brand-flagship"
    | "checkout-flow";
  accentColor: "#0600FE" | "#FC1B91" | "#080808";
  summary: string;
}

/**
 * Demonstration slots for the spiral gallery.
 * Replace with genuine Clickwise project screenshots and verified URLs when supplied.
 */
export const SPIRAL_PROJECTS: SpiralProject[] = [
  {
    id: "demo-01",
    indexLabel: "01",
    title: "Demo Concept · Studio Web",
    category: "Web Development",
    isDemonstration: true,
    url: null,
    previewVariant: "editorial-web",
    accentColor: "#0600FE",
    summary: "Demonstration slot ready for a custom website case study.",
  },
  {
    id: "demo-02",
    indexLabel: "02",
    title: "Demo Concept · Storefront",
    category: "E-commerce Solutions",
    isDemonstration: true,
    url: null,
    previewVariant: "commerce-grid",
    accentColor: "#FC1B91",
    summary: "Demonstration slot ready for an online store build.",
  },
  {
    id: "demo-03",
    indexLabel: "03",
    title: "Demo Concept · AI Copilot",
    category: "AI Product Engineering",
    isDemonstration: true,
    url: null,
    previewVariant: "ai-workbench",
    accentColor: "#0600FE",
    summary: "Demonstration slot ready for an AI product interface.",
  },
  {
    id: "demo-04",
    indexLabel: "04",
    title: "Demo Concept · Product App",
    category: "Web Applications",
    isDemonstration: true,
    url: null,
    previewVariant: "webapp-metrics",
    accentColor: "#080808",
    summary: "Demonstration slot ready for a full-stack web application.",
  },
  {
    id: "demo-05",
    indexLabel: "05",
    title: "Demo Concept · Brand Launch",
    category: "Web Development",
    isDemonstration: true,
    url: null,
    previewVariant: "brand-flagship",
    accentColor: "#FC1B91",
    summary: "Demonstration slot ready for a flagship marketing experience.",
  },
  {
    id: "demo-06",
    indexLabel: "06",
    title: "Demo Concept · Checkout UX",
    category: "E-commerce Solutions",
    isDemonstration: true,
    url: null,
    previewVariant: "checkout-flow",
    accentColor: "#0600FE",
    summary: "Demonstration slot ready for a conversion-focused storefront.",
  },
];
