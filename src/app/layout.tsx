import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./seo-accessibility.css";
import "./premium-motion.css";
import "./brand-family.css";
import "./contact-details.css";
import "./footer.css";
import "./experience-media.css";
import "./catalog.css";
import "./christmas.css";
import "./new-year.css";

export const metadata: Metadata = {
  "metadataBase": new URL("https://beauty.equilibria.cloud"),
  "title": "Estética facial y corporal en La Paz | Equilibria Beauty",
  "description": "Conoce los tratamientos de estética facial y corporal, cuidado de la piel y atención personalizada de Equilibria Beauty en La Paz, Bolivia.",
  "alternates": {
    "canonical": "/"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Estética facial y corporal en La Paz | Equilibria Beauty",
    "description": "Conoce los tratamientos de estética facial y corporal, cuidado de la piel y atención personalizada de Equilibria Beauty en La Paz, Bolivia.",
    "url": "/",
    "siteName": "Equilibria Beauty",
    "locale": "es_BO",
    "type": "website",
    "images": [
      {
        "url": "/images/hero-beauty-hd.webp",
        "alt": "Estética facial y corporal en La Paz | Equilibria Beauty"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Estética facial y corporal en La Paz | Equilibria Beauty",
    "description": "Conoce los tratamientos de estética facial y corporal, cuidado de la piel y atención personalizada de Equilibria Beauty en La Paz, Bolivia.",
    "images": [
      "/images/hero-beauty-hd.webp"
    ]
  }
};

export const viewport: Viewport = { themeColor: "#382318" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-BO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
