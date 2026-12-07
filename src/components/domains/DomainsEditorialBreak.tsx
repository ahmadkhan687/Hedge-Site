import Image from "next/image";

export default function DomainsEditorialBreak() {
  return (
    <section
      id="domains-editorial"
      className="relative hidden w-full scroll-mt-24 overflow-hidden lg:block"
    >
      <Image
        src="/Domains/D2.webp"
        alt="Spiral staircase rising toward a skylight"
        width={1024}
        height={550}
        className="h-auto w-full object-contain"
        sizes="(max-width: 1024px) 100vw, 1600px"
      />
    </section>
  );
}
