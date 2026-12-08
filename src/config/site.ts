export const siteConfig = {
  name: "Lila's Cakes",
  tagline: "Pastelería artesanal",
  description:
    "Pastelería artesanal en Turmero, Estado Aragua. Repostería fresca horneada cada día.",
  email: "lilamalave@gmail.com",
  // WhatsApp del cliente (formato internacional, sin espacios)
  whatsapp: "+584121485886",
  // Cuenta real de Instagram del cliente
  instagram: "https://www.instagram.com/lilascakes.20",
  // URL real de producción (Netlify, sin dominio propio)
  url: "https://lilascakes.netlify.app",
  location: "Turmero, Estado Aragua, Venezuela",
  address: {
    locality: "Turmero",
    region: "Aragua",
    country: "VE",
  },
  ogImage:
    "/og-1200x630.jpeg",
} as const;

export type SiteConfig = typeof siteConfig;
