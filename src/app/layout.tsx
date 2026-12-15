import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { getRequestLocale } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { LanguageProvider } from "@/i18n/LanguageProvider";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { meta } = getDictionary(locale);

  return {
    metadataBase: new URL("https://profile.jeisi.workers.dev"),
    verification: {
      google: "SmhnsOccZ7BDBIqJ4ux5aX3TS2yBOMXGYPPbZipIfKI",
    },
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords],
    authors: [{ name: "Jeisi Rosales" }],
    creator: "Jeisi Rosales",

    // Open Graph (Redes Sociales y WhatsApp)
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url: "https://profile.jeisi.workers.dev",
      title: meta.ogTitle,
      description: meta.description,
      siteName: "Jeisi Rosales Portfolio",
      images: [
        {
          url: "/assets/logos/og-image.jpg",
          width: 1200,
          height: 630,
          alt: meta.ogImageAlt,
        },
      ],
    },

    // Twitter Card
    twitter: {
      card: "summary_large_image",
      title: meta.twitterTitle,
      description: meta.description,
      images: ["/assets/logos/og-image.jpg"],
    },

    icons: {
      icon: [
        { url: "/assets/logos/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/assets/logos/favicon-48.png", sizes: "48x48", type: "image/png" },
      ],
      apple: { url: "/assets/logos/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialLocale = await getRequestLocale();
  const { meta } = getDictionary(initialLocale);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jeisi Rosales",
    url: "https://profile.jeisi.workers.dev/",
    image: "https://profile.jeisi.workers.dev/assets/logos/og-image.jpg",
    jobTitle: meta.jobTitle,
    description: meta.schemaDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Isla de Margarita",
      addressRegion: "Nueva Esparta",
      addressCountry: "VE",
    },
    knowsAbout: [
      "Desarrollo Web",
      "React",
      "Next.js",
      "Node.js",
      "Arquitectura Limpia",
      "SEO Técnico",
    ],
    sameAs: [
      "https://github.com/JeisiRosales",
      "https://www.linkedin.com/in/jeisi-rosales/",
    ],
  };

  return (
    <html lang={initialLocale} className={`${syne.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body>
        <LanguageProvider initialLocale={initialLocale}>
          <NavBar />
          {children}
          <Footer />
        </LanguageProvider>

        {/* Schema markup para el nombre del sitio */}
        <Script id="schema-person" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify(personSchema)}
        </Script>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BVSSFFNQW4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BVSSFFNQW4');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ykhph862v7");
          `}
        </Script>
      </body>
    </html>
  );
}