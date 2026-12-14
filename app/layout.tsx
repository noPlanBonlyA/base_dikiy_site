import type { Metadata, Viewport } from "next";
import { Caveat, Manrope, Unbounded } from "next/font/google";
import { AvgustPeek } from "@/components/avgust/AvgustPeek";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { isFilled, site } from "@/content/site";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700", "900"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

// Только для записки к букету
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — дикие букеты на Преображенке`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
    title: `${site.name} — дикие букеты на Преображенке`,
    description: site.description,
    images: [{ url: "/photos/hero.jpg", alt: "Букет в фирменной расписной банке Base.Dikiy" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0B0A",
  colorScheme: "dark",
};

// schema.org: адрес, телефон и часы попадут сюда, как только заполнишь их в content/site.ts
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/photos/hero.jpg`,
  sameAs: [site.telegram.url],
  areaServed: site.city,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "RU",
    ...(isFilled(site.address) && { streetAddress: site.address }),
  },
  ...(isFilled(site.phone) && { telephone: site.phone }),
  ...(isFilled(site.email) && { email: site.email }),
  ...(isFilled(site.hours) && { openingHours: site.hours }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-cream">
        <a
          href="#main"
          className="sr-only rounded-full bg-accent px-5 py-3 font-extrabold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Перейти к содержимому
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <AvgustPeek />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
