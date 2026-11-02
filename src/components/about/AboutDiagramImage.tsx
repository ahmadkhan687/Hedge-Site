import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function AboutDiagramImage() {
  return (
    <section className="w-full overflow-hidden bg-[#F4F0EA]">
      <MobileOptimizedImage
        mobileMaxWidth={1280}
        src="/About/Artboard%201.webp"
        alt="Conference room overlooking the city"
        width={1728}
        height={901}
        className="h-auto w-full object-contain"
        sizes="(max-width: 1728px) 100vw, 1728px"
        priority
      />
    </section>
  );
}
//Adding a comment to trigger a build
