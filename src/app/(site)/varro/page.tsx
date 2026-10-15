import type { Metadata } from "next";
import VarroCtaSection from "@/components/varro/VarroCtaSection";
import VarroEditorialSection from "@/components/varro/VarroEditorialSection";
import VarroFiveMovesSection from "@/components/varro/VarroFiveMovesSection";
import VarroHeroSection from "@/components/varro/VarroHeroSection";
import VarroIntelligenceSection from "@/components/varro/VarroIntelligenceSection";

const title = "Varro | The Hedge Collective";
const description =
  "Explore emerging patterns and overlooked perspectives through AI-powered products that bring clarity to complex, evolving information landscapes.";
const url = "https://thehedgecollective.co.uk/varro";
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

export default function VarroPage() {
  return (
    <main className="flex-1 bg-[#F5F0E8]">
      <VarroHeroSection />
      <VarroIntelligenceSection />
      <VarroEditorialSection />
      <VarroFiveMovesSection />
      <VarroCtaSection />
    </main>
  );
}
