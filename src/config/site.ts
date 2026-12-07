export const siteConfig = {
  name: "Lila's Cakes",
  tagline: "Pastelería artesanal",
  description:
    "Pastelería artesanal en Turmero, Estado Aragua. Repostería fresca horneada cada día.",
  development_email: "nolascomalave@hotmail.com",
  email: "lilamalave@gmail.com",
  // WhatsApp del cliente (formato internacional, sin espacios)
  whatsapp: "+584121485886",
  // Cuenta real de Instagram del cliente
  instagram: "https://www.instagram.com/lilascakes.20",
  // TODO: reemplazar por el dominio real de producción
  url: "https://lilascakes.com",
  location: "Turmero, Estado Aragua, Venezuela",
  address: {
    locality: "Turmero",
    region: "Aragua",
    country: "VE",
  },
  ogImage:
    "/og.jpeg",
} as const;

export type SiteConfig = typeof siteConfig;
