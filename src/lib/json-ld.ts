/**
 * Serialize JSON-LD for embedding in <script type="application/ld+json">.
 * Escapes `<` so payload cannot break out of the script tag.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://thehedgecollective.co.uk/#organization",
  name: "The Hedge Collective",
  url: "https://thehedgecollective.co.uk/",
  description:
    "The Hedge Collective combines strategic insight and advanced technology to help organisations understand emerging risks and make informed decisions.",
  logo: {
    "@type": "ImageObject",
    url: "https://thehedgecollective.co.uk/Home/logo.webp",
  },
  sameAs: ["https://www.linkedin.com/company/thehedgecollective/"],
  knowsAbout: [
    "Artificial intelligence risk",
    "Geopolitical intelligence",
    "Synthetic media",
    "Digital sovereignty",
    "Strategic foresight",
  ],
} as const;

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://thehedgecollective.co.uk/#website",
  name: "The Hedge Collective",
  url: "https://thehedgecollective.co.uk/",
  publisher: { "@id": "https://thehedgecollective.co.uk/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://thehedgecollective.co.uk/perspectives?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
} as const;
