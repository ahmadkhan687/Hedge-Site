import Image from "next/image";

export default function RequestAccessHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <h1 className="sr-only">See for yourself.</h1>
      <p className="sr-only">
        Tell us about the challenge your brand or organization is facing.
      </p>
      <Image
        src="/Request%20a%20briefing/Hero-request.jpg"
        alt="See for yourself. Tell us about the challenge your brand or organization is facing."
        width={1024}
        height={480}
        className="block h-auto w-full max-w-none object-contain"
        priority
        unoptimized
        sizes="100vw"
      />
    </section>
  );
}
