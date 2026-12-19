import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS, DRIVER_PACKAGES, VEHICLES } from "@/data/business";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#151515",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: "Smart Drive Cars | Self Drive Car Rental & Car Driver Services",
    template: "%s | Smart Drive Cars",
  },
  description:
    "Smart Drive Cars offers self-drive car rentals starting from ₹999/day and professional car driver services starting from ₹350/trip across Hyderabad Twin Cities. Drive Smarter. Go Further.",
  keywords: [
    "Smart Drive Cars",
    "Self Drive Car Rental Hyderabad",
    "Self Drive Car Rental",
    "Car Rental Services",
    "Self Drive Cars",
    "Car Driver Services Hyderabad",
    "Car Driver Services",
    "Local Driver Services",
    "Outstation Driver Services",
  ],
  authors: [{ name: BUSINESS.name }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    title: "Smart Drive Cars | Self Drive Car Rental & Car Driver Services",
    description:
      "Convenient self-drive car rentals and professional driver services. Explore our fleet with clear 24-hour rates and flexible hourly driver packages.",
    images: [
      {
        url: "/images/hero-automotive.jpg",
        width: 1200,
        height: 675,
        alt: "Smart Drive Cars – Self Drive Car Rental & Car Driver Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Drive Cars | Self Drive Car Rental & Car Driver Services",
    description:
      "Convenient self-drive car rentals and professional driver services. Drive Smarter. Go Further.",
    images: ["/images/hero-automotive.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/smart-drive-logo.jpg",
    apple: "/images/smart-drive-logo.jpg",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: BUSINESS.name,
  description: BUSINESS.aboutContent,
  slogan: BUSINESS.tagline,
  url: BUSINESS.siteUrl,
  email: BUSINESS.email,
  telephone: BUSINESS.phones.map((p) => `+91${p.digits}`),
  image: `${BUSINESS.siteUrl}/images/hero-automotive.jpg`,
  logo: `${BUSINESS.siteUrl}${BUSINESS.logo}`,
  hasMap: BUSINESS.mapsUrl,
  areaServed: BUSINESS.serviceArea,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Self Drive Cars & Driver Services",
    itemListElement: [
      ...VEHICLES.map((vehicle) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Car",
          name: vehicle.displayName,
        },
        priceCurrency: "INR",
        price: vehicle.price,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: vehicle.price,
          priceCurrency: "INR",
          unitText: "24 Hours",
        },
      })),
      ...DRIVER_PACKAGES.map((pkg) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `Local Car Driver Service – ${pkg.duration}`,
        },
        priceCurrency: "INR",
        price: pkg.charge,
      })),
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-white text-[#151515] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
