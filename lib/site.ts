import type { Metadata } from "next";
import { branches, company } from "@/content/company";
import { services } from "@/content/services";

export const siteUrl = new URL(process.env.SITE_URL || "https://www.bizlinkqatar.com");

export function shareMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/images/doha-daytime.webp", alt: "Daytime Doha skyline" }];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "BizLink Qatar", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "BizLink Trading and Contracting Services WLL",
  slogan: company.subTagline,
  identifier: company.registration,
  url: siteUrl.href,
  image: new URL("/images/doha-daytime.webp", siteUrl).href,
  telephone: ["+97477661037", "+97450091006", "+97470081001"],
  email: company.email,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+97450091006",
      contactType: "customer service",
      email: company.email,
    },
    {
      "@type": "ContactPoint",
      telephone: "+97477661037",
      contactType: "sales",
      email: company.supportEmail,
    },
    {
      "@type": "ContactPoint",
      telephone: "+97470081001",
      contactType: "corporate desk",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Building # 28, Unit # 7, Zone # 22, Street # 342, Al Jazeera Street, Main Road, Bin Mahmoud",
    addressLocality: "Doha",
    addressCountry: "QA",
    postOfficeBoxNumber: "13710",
  },
  location: [
    {
      "@type": "Place",
      name: "BizLink Typing & PRO Centre — Bin Mahmoud",
      address: "Building # 28, Unit # 7, Zone # 22, Street # 342, Al Jazeera Street, Main Road, Bin Mahmoud, Doha, Qatar",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.284164,
        longitude: 51.513042,
      },
    },
    {
      "@type": "Place",
      name: "BizLink Corporate Head Office — Ain Khalid",
      address: "Building #43, Zone #56, Street # 100, Souq Naif, East Industrial Area Road, Ain Khalid, Doha, Qatar",
    },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.284164,
    longitude: 51.513042,
  },
  hasMap: branches[1].mapsDirectUrl,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "BizLink Integrated Business Divisions & Services",
    itemListElement: services.map((division) => ({
      "@type": "OfferCatalog",
      name: division.title,
      url: new URL(`/services/${division.id}`, siteUrl).href,
      itemListElement: division.subServices.map((sub) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: sub.title,
          description: sub.tagline,
        },
      })),
    })),
  },
};

export const publicPaths = [
  "/",
  "/about",
  "/company-profile",
  "/services",
  "/services/business-corporate",
  "/services/digital-creative",
  "/services/trading-supply",
  "/services/facility-maintenance",
  "/services/automotive",
  "/contact",
  "/privacy",
];
