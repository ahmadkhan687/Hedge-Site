import type { Metadata } from "next";
import PerspectivesPageSection from "@/components/perspectives/PerspectivesPageSection";

const title = "Perspectives | The Hedge Collective";
const description =
  "Read The Hedge Collective's perspectives on artificial intelligence, synthetic media, cyber signals, supply chains and geopolitical change.";
const url = "https://thehedgecollective.co.uk/perspectives";
const shareImage = "https://thehedgecollective.co.uk/og/share-og.png?v=2";

export const revalidate = 60;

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

export default function PerspectivesPage() {
  return (
    <main className="flex-1 bg-[#F4F0EA]">
      <PerspectivesPageSection />
    </main>
  );
}
