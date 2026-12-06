export interface SpiralProject {
  id: string;
  indexLabel: string;
  title: string;
  category:
    | "Web Development"
    | "Web Applications"
    | "E-commerce Solutions"
    | "AI Product Engineering";
  url: string;
  image: string;
  summary: string;
}

/**
 * Selected work websites rendered in the spiral exhibition gallery.
 * Hero previews are pre-captured 16:9 WebP screenshots of each live deployment.
 */
export const SPIRAL_PROJECTS: SpiralProject[] = [
  {
    id: "aranya-ecommerce",
    indexLabel: "01",
    title: "Aranya — The Art of Nature",
    category: "E-commerce Solutions",
    url: "https://aranya-ecommerce-platform-2026.vercel.app",
    image: "/projects/aranya-hero.webp",
    summary: "Honey, soap & botanical oils storefront — aranya-ecommerce-platform-2026.vercel.app",
  },
  {
    id: "design-consortium",
    indexLabel: "02",
    title: "Design Consortium",
    category: "Web Development",
    url: "https://design-consortium-site.vercel.app",
    image: "/projects/design-consortium-hero.webp",
    summary: "Architecture & interior studio in Guwahati — design-consortium-site.vercel.app",
  },
  {
    id: "simplex-architectures",
    indexLabel: "03",
    title: "Simplex Architectures",
    category: "Web Development",
    url: "https://simplex-architectures.vercel.app",
    image: "/projects/simplex-hero.webp",
    summary: "From Vision to Structure architectural showcase — simplex-architectures.vercel.app",
  },
  {
    id: "rang-ghar-arch",
    indexLabel: "04",
    title: "Rang-Ghar Arch",
    category: "Web Development",
    url: "https://rang-ghar-arch.vercel.app",
    image: "/projects/rang-ghar-hero.webp",
    summary: "Architecture & spatial design portfolio — rang-ghar-arch.vercel.app",
  },
  {
    id: "terminal-40",
    indexLabel: "05",
    title: "Terminal 40",
    category: "Web Applications",
    url: "https://terminal-40.vercel.app",
    image: "/projects/terminal-40-hero.webp",
    summary: "Food destination & interactive directory — terminal-40.vercel.app",
  },
];
