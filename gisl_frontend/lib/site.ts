export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME || "Global Institute for Sustainable Leadership";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://globalinstituteforsustainableleadership.org";

export const SITE_EMAIL =
  process.env.NEXT_PUBLIC_SITE_EMAIL || "info@globalinstituteforsustainableleadership.org";

export const SITE_WHATSAPP =
  process.env.NEXT_PUBLIC_SITE_WHATSAPP || "+1 (954) 268-0044";

export const SITE_WHATSAPP_LINK = `https://wa.me/${SITE_WHATSAPP.replace(/\D/g, "")}`;

export const SITE_ADDRESS =
  process.env.NEXT_PUBLIC_SITE_ADDRESS || "7901 NW 3rd St, Pembroke Pines, Florida";
