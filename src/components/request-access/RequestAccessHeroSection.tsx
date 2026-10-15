import Image from "next/image";

export default function RequestAccessHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F4F0EA]">
      <h1 className="sr-only">See for yourself.</h1>
      <p className="sr-only">
        Bring the problem you can&apos;t say out loud.
      </p>
      <Image
        src="/Domains/request1.webp"
        alt="See for yourself. Bring the problem you can't say out loud."
        width={9525}
        height={4467}
        className="block h-auto w-full max-w-none object-contain"
        priority
        unoptimized
        sizes="100vw"
      />
    </section>
  );
}
