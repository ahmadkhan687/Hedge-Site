import type { Metadata } from "next";
import AboutSection from "@/components/about/AboutSection";

const title = "About | The Hedge Collective";
const description =
  "The Hedge Collective develops strategic insight and technology for organisations navigating digital risks, helping teams understand change and make informed decisions with greater control.";
const url = "https://thehedgecollective.co.uk/about";
const shareImage = "https://thehedgecollective.co.uk/og/share-og.png?v=2";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    type: "website",
    title,
    description,
    url,
    images: [{ url: shareImage }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: shareImage }],
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-[#F4F0EA]">
      <AboutSection />
    </main>
  );
}
