import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import HomeSectionGate from "@/components/home/HomeSectionGate";

const OperatingModelSection = dynamic(
  () => import("@/components/home/OperatingModelSection"),
);
const ThreatSection = dynamic(() => import("@/components/home/ThreatSection"));
const DarkContainerSection = dynamic(
  () => import("@/components/home/DarkContainerSection"),
);
const OurApproachSection = dynamic(
  () => import("@/components/home/OurApproachSection"),
);
const MovingFlowingSection = dynamic(
  () => import("@/components/home/MovingFlowingSection"),
);
const DomainsSection = dynamic(() => import("@/components/home/DomainsSection"));
const SovereigntySection = dynamic(
  () => import("@/components/home/SovereigntySection"),
);
const PerspectiveSection = dynamic(
  () => import("@/components/home/PerspectiveSection"),
);

export const metadata: Metadata = {
  title: "The Hedge Collective | Strategic Intelligence for the AI Era",
  description:
    "The Hedge Collective helps organisations understand AI-generated risks, synthetic media and geopolitical change, combining advanced technology with independent strategic insight.",
  alternates: {
    canonical: "https://thehedgecollective.co.uk/",
  },
  openGraph: {
    title: "The Hedge Collective | Strategic Intelligence for the AI Era",
    description:
      "The Hedge Collective helps organisations understand AI-generated risks, synthetic media and geopolitical change, combining advanced technology with independent strategic insight.",
    url: "https://thehedgecollective.co.uk/",
  },
};

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <OperatingModelSection />
      <HomeSectionGate>
        <ThreatSection />
      </HomeSectionGate>
      <HomeSectionGate>
        <DarkContainerSection />
      </HomeSectionGate>
      <HomeSectionGate>
        <OurApproachSection />
      </HomeSectionGate>
      <HomeSectionGate>
        <MovingFlowingSection />
      </HomeSectionGate>
      <HomeSectionGate>
        <DomainsSection />
      </HomeSectionGate>
      <HomeSectionGate>
        <SovereigntySection />
      </HomeSectionGate>
      <HomeSectionGate>
        <PerspectiveSection />
      </HomeSectionGate>
    </main>
  );
}
