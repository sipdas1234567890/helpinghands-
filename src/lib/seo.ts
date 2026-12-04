import type { Metadata } from "next";
import type { ProductItem } from "@/types/cms";

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (url && url.startsWith("http")) {
    return url.replace(/\/$/, "");
  }
  return "https://helpinghands.example.org";
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const baseUrl = getSiteUrl();
  const canonicalUrl = `${baseUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Helping Hands — A Voice for Voiceless",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${baseUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "Helping Hands — A Voice for Voiceless",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/opengraph-image`],
    },
  };
}

export function buildOrganizationJsonLd(officialEmail?: string) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Helping Hands",
    alternateName: "Helping Hands – A Voice for Voiceless",
    url: baseUrl,
    description:
      "An Assistive Technology, Innovation & EdTech Startup building GloveCom, mentoring student builders and founders, and delivering practical hardware & EdTech training across India.",
    ...(officialEmail ? { email: officialEmail } : {}),
  };
}

export function buildProductJsonLd(product: ProductItem) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} – ${product.tagline}`,
    description: product.shortSummary,
    url: `${baseUrl}/products/${product.slug}`,
    brand: {
      "@type": "Brand",
      name: "Helping Hands",
    },
    category: "Assistive Technology & Accessibility Solutions",
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
