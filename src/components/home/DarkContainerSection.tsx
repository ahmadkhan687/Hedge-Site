import Image from "next/image";
import Link from "next/link";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { WordReveal } from "@/components/ui/text-reveal";
import { coverImageAlt, type Article } from "@/lib/articles";
import { getPublishedArticlesListing } from "@/lib/articles-api";

function formatHomeArticleDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function PerspectiveCard({
  article,
}: {
  article: Article;
}) {
  const readingTime = article.reading_time_minutes
    ? ` / ${article.reading_time_minutes} min read`
    : "";

  return (
    <article className="min-w-0">
      <Link
        href={`/perspectives/${article.slug}`}
        aria-label={`Read ${article.title}`}
        className="group relative block aspect-[1.24/1] overflow-hidden bg-[#E8E4DC]"
      >
        {article.cover_image_url ? (
          <Image
            src={article.cover_image_url}
            alt={coverImageAlt(article)}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            unoptimized={article.cover_image_url.includes("supabase.co")}
          />
        ) : (
          <span className="absolute inset-0 bg-[#111]/5" aria-hidden="true" />
        )}
      </Link>

      <p className="mt-3 border-t border-[#111]/10 pt-3 font-inter text-[18px] font-medium leading-[1.4] text-[#636363]">
        {formatHomeArticleDate(article.published_at)}
        {readingTime}
      </p>
      <h3 className="mt-3 font-eb-garamond text-[40px] font-normal leading-[1.15] text-[#1E2124]">
        <Link
          href={`/perspectives/${article.slug}`}
          className="text-inherit no-underline transition-opacity hover:opacity-70"
        >
          {article.title}
        </Link>
      </h3>
      {article.subtitle ? (
        <p className="mt-3 font-inter text-[22px] font-normal leading-[1.5] text-[#636363]">
          {article.subtitle}
        </p>
      ) : null}
      <Link
        href={`/perspectives/${article.slug}`}
        className="mt-4 inline-block font-inter text-[18px] font-medium text-[#1E2124] underline underline-offset-2 transition-opacity hover:opacity-65"
      >
        Read article
      </Link>
    </article>
  );
}

export default async function DarkContainerSection() {
  const articles = (await getPublishedArticlesListing()).slice(0, 2);

  return (
    <section className="mt-30 w-full overflow-hidden bg-[#F4F0EA] text-[#111]">
      <div className={`${HOME_CONTENT_SHELL} py-8 sm:py-12 lg:py-16`}>
        <section
          aria-labelledby="independence-heading"
          className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-20 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[192px_minmax(0,1fr)] lg:gap-10"
        >
          <div className="flex flex-col gap-18">
            <p className="font-inter text-[18px] font-medium uppercase leading-[1.3] tracking-[0.04em] text-[#6B665F]">
              Independence
            </p>
            <div className="relative aspect-square overflow-hidden shadow-[0px_4px_4px_0px_#00000040]">
              <Image
                src="/Home/independence.jpg"
                alt="A control dial representing independent technology"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(127.93deg, rgba(0, 0, 0, 0.2) 1.07%, rgba(51, 51, 51, 0.2) 50.54%, rgba(102, 102, 102, 0.2) 84.4%)",
                  mixBlendMode: "overlay",
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-13 sm:gap-10">
            <WordReveal
              id="independence-heading"
              as="h2"
              className="font-eb-garamond text-[66px] font-normal leading-[1.08] text-[#111]"
              segments={[{ text: "Progress should strengthen independence." }]}
            />
            <p className="mt-5 max-w-[760px] font-inter text-[26px] font-medium leading-[1.5] text-[#333]">
              Better systems should strengthen your capability, not your
              dependence. We design around your needs for data control, human
              oversight and operational independence.
            </p>
            <Link
              href="/sovereignty"
              className="font-inter text-[24px] font-medium text-[#111] underline underline-offset-2 transition-opacity hover:opacity-65"
            >
              Your data. Your control.
            </Link>
          </div>
        </section>

        <div className="mt-38 h-px w-full bg-[#111]/10 sm:my-10 lg:my-32" />

        <section aria-labelledby="perspectives-heading">
          <header className="mb-6 flex flex-col items-start gap-3 sm:mb-8">
            <p className="font-inter text-[18px] font-medium uppercase leading-[1.3] tracking-[0.04em] text-[#6B665F]">
              Perspectives
            </p>
            <WordReveal
              id="perspectives-heading"
              as="h2"
              className="mt-4 font-eb-garamond text-[72px] font-medium leading-[1.08] text-[#111]"
              segments={[{ text: "Thinking beyond the obvious." }]}
            />
            <p className="mt-5 max-w-[1060px] font-inter text-[26px] font-medium leading-[1.5] text-[#6B665F]">
              Our thinking on difficult questions, Decision Intelligence and
              the technologies changing what organisations can achieve.
            </p>
          </header>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:gap-8">
              {articles.map((article) => (
                <PerspectiveCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <p className="font-inter text-[18px] text-[#6B665F]">
              No perspectives published yet.
            </p>
          )}

          <div className="mt-6 flex justify-end sm:mt-8">
            <Link
              href="/perspectives"
              className="inline-flex h-[73px] w-full items-center justify-center border border-[#1E2124] px-6 py-5 text-center font-inter text-[18px] font-medium leading-[100%] tracking-normal text-[#111] no-underline transition-colors hover:bg-[#111] hover:text-[#F4F0EA] sm:w-[342px]"
            >
              Explore Perspectives
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}