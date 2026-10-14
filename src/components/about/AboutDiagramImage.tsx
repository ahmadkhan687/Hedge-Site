import Image from "next/image";

export default function AboutDiagramImage() {
  return (
    <section className="w-full overflow-hidden bg-[#F4F0EA]">
      <Image
        src="/About/image1.webp"
        alt="Conference room overlooking the city"
        width={1024}
        height={534}
        className="h-auto w-full object-contain"
        sizes="(max-width: 1728px) 100vw, 1728px"
        priority
      />
    </section>
  );
}
