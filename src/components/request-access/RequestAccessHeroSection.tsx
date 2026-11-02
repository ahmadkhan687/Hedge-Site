import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function RequestAccessHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F4F0EA]">
      <h1 className="sr-only">See for yourself.</h1>
      <p className="sr-only">
        Bring the problem you can&apos;t say out loud.
      </p>
      <MobileOptimizedImage
        mobileMaxWidth={2048}
        src="/Domains/request1.webp"
        alt="Request a briefing graphic reading: See for yourself. Bring the problem you can't say out loud."
        width={9525}
        height={4467}
        className="block h-auto w-full max-w-none object-contain"
        priority
        sizes="100vw"
      />
    </section>
  );
}
