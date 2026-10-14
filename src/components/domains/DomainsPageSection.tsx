import DomainThreatSection from "@/components/domains/DomainThreatSection";
import DomainsClosingSection from "@/components/domains/DomainsClosingSection";
import DomainsEditorialBreak from "@/components/domains/DomainsEditorialBreak";
import DomainsHeroSection from "@/components/domains/DomainsHeroSection";
import DomainsMethodSection from "@/components/domains/DomainsMethodSection";
import DomainsPrecisionCallout from "@/components/domains/DomainsPrecisionCallout";
import DomainsScaleSection from "@/components/domains/DomainsScaleSection";
import DomainsSectionIndicator from "@/components/domains/DomainsSectionIndicator";
import DomainsHashScroll from "@/components/domains/DomainsHashScroll";

const syntheticFields = [
  { label: "Region", value: "Global brand, major product launch" },
  { label: "Media", value: "Synthetic video and cloned voice" },
  {
    label: "Hand",
    value: "Coordinated accounts amplifying the clip",
  },
  { label: "Intent", value: "Shape opinion before launch day" },
  { label: "Reviewed", value: "Flagged for review before peak coverage" },
  {
    label: "Done",
    value:
      "The right people are informed, so the organisation can issue a clear, accurate response",
  },
  { label: "Sources", value: "2 confirmed" },
];

const coordinatedFields = [
  {
    label: "Architecture",
    value: "Accounts presenting as genuine public opinion",
  },
  {
    label: "Hand",
    value: "An observed pattern awaiting further evaluation",
  },
  {
    label: "Built to",
    value: "Implications for a brand across regions",
  },
  {
    label: "Outcome",
    value: "A clear report prepared for the relevant stakeholders",
  },
  { label: "Sources", value: "2 confirmed" },
];

const emergingFields = [
  {
    label: "Risk",
    value: "New technology bringing new risks for brands and institutions",
  },
  {
    label: "Scale",
    value: "Activity spread across several regions and platforms",
  },
  {
    label: "Review",
    value: "Patterns surfaced for the team to assess and prioritise",
  },
  {
    label: "Prepare",
    value: "Guidance on what is changing and what it means for you",
  },
  { label: "Sources", value: "2 confirmed" },
];

export default function DomainsPageSection() {
  return (
    <>
      <DomainsHashScroll />
      <DomainsSectionIndicator />
      <DomainsHeroSection />

      <DomainThreatSection
        id="domains-threat-synthetic"
        eyebrow="Varro field"
        title="Synthetic Media and Brand Trust"
        columns={[
          {
            label: "What it is",
            text: "Digital content that influences how information is understood. The changing role of artificial intelligence in digital communication.",
          },
          {
            label: "What Varro does",
            text: "Helps teams navigate a changing digital landscape with greater clarity and confidence. Helps teams respond to misleading content quickly, with facts.",
          },
          {
            label: "On the page",
            text: "What was found. Where it came from. Suggested response and timing for your team to review.",
          },
        ]}
        imageSrc="/Domains/Below varo.webp"
        imageAlt="Synthetic media and brand trust diagram"
        imageHeight="h-[320px] sm:h-[600px] lg:h-[888px]"
        imageClassName="object-cover object-[center_85%] lg:object-contain lg:object-bottom"
        quote="Helping organizations navigate an increasingly connected world with greater clarity and a broader perspective."
        caseLabel="Illustrative scenario"
        verdict="Synthetic media · Brand trust"
        caseHeading="Illustrative scenario: a synthetic video of a company executive announcing false news ahead of a major launch."
        caseFields={syntheticFields}
        mobileCaseFollowImage="/Domains/Rectangle.webp"
      />

      <DomainsEditorialBreak />

      <DomainThreatSection
        id="domains-threat-networks"
        eyebrow="Varro hand"
        title="Coordinated Online Activity"
        columns={[
          {
            label: "What it is",
            text: "Recognising relationships within complex online environments. Understanding how online conversations evolve and spread.",
          },
          {
            label: "What Varro does",
            text: "Helps teams see how accounts relate to each other and, where information is available, how activity may be linked.",
          },
          {
            label: "On the page",
            text: "How accounts connect. What may be coordinated. What the activity appears designed to achieve.",
          },
        ]}
        imageSrc="/Domains/IMAGES HEDGE WEB-AI REMOVAL (1).webp"
        imageAlt="Satellite dish array in mountainous terrain"
        imageHeight="h-[300px] sm:h-[450px] lg:h-[574px]"
        imageClassName="object-cover object-top"
        quote="We never call activity coordinated on volume alone."
        caseLabel="Illustrative scenario"
        verdict="Coordinated activity · Multi-region"
        caseHeading="Illustrative scenario: A changing digital landscape with implications for a brand."
        caseFields={coordinatedFields}
        hideImageOnMobile
        hideCaseOnMobile
      />

      <DomainsPrecisionCallout />

      <DomainThreatSection
        id="domains-threat-emerging-risks"
        eyebrow="Varro path"
        title="Emerging Digital Risks"
        columns={[
          {
            label: "What it is",
            text: "New technology brings new risks for brands and institutions.",
          },
          {
            label: "What Varro does",
            text: "We help your team understand what is changing, what it means for you and how to prepare.",
          },
          {
            label: "On the page",
            text: "What is shifting. What it may mean for your brand. Practical steps your team can take next.",
          },
        ]}
        imageSrc="/Domains/engineered.webp"
        imageAlt="Digital interfaces showing emerging online risks"
        imageHeight="h-[280px] sm:h-[350px] lg:h-[400px]"
        imageClassName="object-cover object-center"
        quote="New tools change the conversation. Preparation starts with clarity."
        caseLabel="Illustrative scenario"
        verdict="Emerging digital risks · Brand"
        caseHeading="Illustrative scenario: emerging digital risks facing brands and institutions."
        caseFields={emergingFields}
        bordered={false}
        hideImageOnMobile
        hideCaseOnMobile
      />

      <DomainsScaleSection />
      <DomainsMethodSection />
      <DomainsClosingSection />
    </>
  );
}
