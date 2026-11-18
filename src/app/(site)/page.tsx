import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import HomeSectionGate from "@/components/home/HomeSectionGate";

const PhilosophySection = dynamic(
  () => import("@/components/home/PhilosophySection"),
);
const OperatingModelSection = dynamic(
  () => import("@/components/home/OperatingModelSection"),
);
const ThreatSection = dynamic(() => import("@/components/home/ThreatSection"));
const DarkContainerSection = dynamic(
  () => import("@/components/home/DarkContainerSection"),
);

const homeTitle = "The Hedge Collective | Strategic Intelligence";
const homeDescription =
  "Independent insight and practical technology to help organisations navigate AI risks, synthetic media and geopolitical change.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: {
    canonical: "https://thehedgecollective.co.uk/",
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "https://thehedgecollective.co.uk/",
  },
  twitter: {
    title: homeTitle,
    description: homeDescription,
  },
};

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <PhilosophySection />
      <OperatingModelSection />
      <HomeSectionGate>
        <ThreatSection />
      </HomeSectionGate>
      <HomeSectionGate>
        <DarkContainerSection />
      </HomeSectionGate>
    </main>
  );
}
