import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://blueupgrade.tech"),
  title: {
    default: "Blue Upgrade Technology | Solutions ERP, Go-to-Market & Optimisation Industrielle au Maroc",
    template: "%s | Blue Upgrade Technology",
  },
  description:
    "Blue Upgrade Technology à Casablanca offre des solutions innovantes pour l'industrie marocaine : stratégie go-to-market, amélioration continue OEE, surveillance de pollution, et implémentation ERP complète. Expertise en transformation digitale, IA et IoT pour optimiser vos chaînes de valeur.",
  keywords: [
    "conseil industriel Maroc",
    "conseil industriel Casablanca",
    "go-to-market Maroc",
    "stratégie marketing industriel",
    "OEE Maroc",
    "amélioration continue",
    "ERP Maroc",
    "ERP Casablanca",
    "optimisation production Maroc",
    "surveillance pollution industrielle",
    "intelligence artificielle Maroc",
    "IoT industrie",
    "cloud computing Maroc",
    "transformation digitale Maroc",
    "Blue Upgrade Technology",
    "conseil ERP Maroc",
    "solutions industrielles Maroc",
    "efficacité opérationnelle",
    "gestion de production",
    "industrie 4.0 Maroc",
  ],
  authors: [{ name: "Blue Upgrade Technology" }],
  creator: "Blue Upgrade Technology",
  publisher: "Blue Upgrade Technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: ["en_US", "fr_FR"],
    url: "https://blueupgrade.tech",
    siteName: "Blue Upgrade Technology",
    title: "Blue Upgrade Technology | Solutions ERP & Optimisation Industrielle au Maroc",
    description:
      "Expert en solutions industrielles au Maroc : stratégie go-to-market, OEE, surveillance de pollution et ERP complet. Basé à Casablanca, nous optimisons vos chaînes de valeur avec IA et IoT.",
    images: [
      {
        url: "/images/logo-blue-upgrade.png",
        width: 1200,
        height: 630,
        alt: "Blue Upgrade Technology - Solutions Industrielles Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Upgrade Technology | Solutions Industrielles Maroc",
    description:
      "Expert en optimisation industrielle au Maroc : ERP, go-to-market, OEE et surveillance de pollution. Transformation digitale pour l'industrie.",
    images: ["/images/logo-blue-upgrade.png"],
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Blue Upgrade Technology",
              alternateName: "Blue Upgrade",
              url: "https://blueupgrade.tech",
              logo: "https://blueupgrade.tech/images/logo-blue-upgrade.png",
              description:
                "Solutions innovantes pour optimiser vos chaînes de valeur industrielles avec IA, IoT et cloud computing. Expert en ERP, go-to-market, OEE et surveillance de pollution au Maroc.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rue Soumaya imm 82, 2ème étage appt n°4",
                addressLocality: "Quartier Palmier, Casablanca",
                addressRegion: "Casablanca-Settat",
                postalCode: "20000",
                addressCountry: "MA",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "33.5731",
                longitude: "-7.5898",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+212-715-674-815",
                contactType: "Sales",
                email: "contact@butconsult.com",
                availableLanguage: ["French", "English", "Arabic"],
                areaServed: "MA",
              },
              sameAs: ["https://netnook.solutions/"],
              founder: {
                "@type": "Organization",
                name: "Netnook Solution",
                url: "https://netnook.solutions/",
              },
              areaServed: {
                "@type": "Country",
                name: "Morocco",
              },
              serviceType: [
                "Conseil en stratégie go-to-market",
                "Amélioration continue et OEE",
                "Surveillance de pollution",
                "Implémentation ERP",
                "Transformation digitale",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://blueupgrade.tech",
              name: "Blue Upgrade Technology",
              image: "https://blueupgrade.tech/images/logo-blue-upgrade.png",
              telephone: "+212715674815",
              email: "contact@butconsult.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rue Soumaya imm 82, 2ème étage appt n°4",
                addressLocality: "Casablanca",
                addressRegion: "Casablanca-Settat",
                postalCode: "20000",
                addressCountry: "MA",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "33.5731",
                longitude: "-7.5898",
              },
              url: "https://blueupgrade.tech",
              priceRange: "$$",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
