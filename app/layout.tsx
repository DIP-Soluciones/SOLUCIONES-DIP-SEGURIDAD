import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import HeaderNav from "@/components/layout/HeaderNav";
import Footer from "@/components/layout/Footer";
import { siteContent } from "@/content/site";
import { FloatingOrbCta } from "@/components/layout/FloatingOrbCta";
import { SECONDARY_SITE_URL, SITE_URL } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  applicationName: "Soluciones DiP",
  keywords: [
    "seguridad electrónica",
    "cámaras de seguridad",
    "CCTV",
    "portones eléctricos",
    "automatización de portones",
    "mantención a condominios",
    "paneles fotovoltaicos",
    "energía solar",
    "alarmas",
    "chapas de seguridad",
    "balizas",
    "Soluciones DiP",
  ],
  authors: [{ name: "Soluciones DiP", url: SITE_URL }],
  creator: "Soluciones DiP",
  publisher: "Soluciones DiP",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: "Soluciones DiP",
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 2688,
        height: 1512,
        alt: "Soluciones DiP - Seguridad electrónica, automatización y energía solar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    images: [
      {
        url: "/images/hero.jpg",
        alt: "Soluciones DiP - Seguridad electrónica, automatización y energía solar",
      },
    ],
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeSocialUrls = siteContent.socials
    .map((s) => s.href)
    .filter((href) => Boolean(href && href.trim().startsWith("http")));
  const sameAsUrls = Array.from(
    new Set([...activeSocialUrls, SECONDARY_SITE_URL])
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Soluciones DiP",
    alternateName: siteContent.brand.name,
    description: siteContent.meta.description,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero.jpg`,
    logo: `${SITE_URL}/images/dip-logo.webp`,
    telephone: siteContent.sections.contact.phone,
    email: siteContent.sections.contact.email,
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
    ...(sameAsUrls.length > 0 ? { sameAs: sameAsUrls } : {}),
  };

  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <HeaderNav />
        {children}
        <Footer />

        {/* Renderiza el botón global del Orbe Flotante */}
        <FloatingOrbCta />
      </body>
    </html>
  );
}