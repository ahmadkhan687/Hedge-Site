import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import ArticleDetailSection from "@/components/perspectives/ArticleDetailSection";
import {
  getPublishedArticleBySlug,
  getPublishedArticlesListing,
  getRelatedArticles,
} from "@/lib/articles-api";
import { serializeJsonLd } from "@/lib/json-ld";
import type { Article } from "@/lib/articles";

export const revalidate = 3600;

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const getArticleBySlug = cache(getPublishedArticleBySlug);

export async function generateStaticParams() {
  const articles = await getPublishedArticlesListing();
  return articles.map((article) => ({ slug: article.slug }));
}

function buildArticleJsonLd(article: Article): Record<string, unknown> {
  const canonicalUrl = `https://thehedgecollective.co.uk/perspectives/${article.slug}`;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    author: {
      "@type": "Organization",
      "@id": "https://thehedgecollective.co.uk/#organization",
      name: "The Hedge Collective",
    },
    headline: article.title,
    articleSection: article.category,
    inLanguage: "en-GB",
    url: canonicalUrl,
    publisher: {
      "@type": "Organization",
      "@id": "https://thehedgecollective.co.uk/#organization",
      name: "The Hedge Collective",
      url: "https://thehedgecollective.co.uk/",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  jsonLd.description = getArticleDescription(article);
  if (article.published_at) {
    jsonLd.datePublished = article.published_at;
  }
  if (article.updated_at) {
    jsonLd.dateModified = article.updated_at;
  }
  jsonLd.speakable = {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", ".article-lead-paragraph"],
  };
  if (article.cover_image_url) {
    jsonLd.image = article.cover_image_url;
  }
  const articleText = article.body
    .map((block) => {
      if (block.type === "paragraph" || block.type === "heading") {
        return block.text.replace(/<[^>]*>/g, " ");
      }
      if (block.type === "quote") return block.text.replace(/<[^>]*>/g, " ");
      if (block.type === "list") {
        return block.items
          .map((item) => `${item.title} ${item.text}`)
          .join(" ");
      }
      if (block.type === "takeaway") return block.points.join(" ");
      return "";
    })
    .join(" ");
  const wordCount = articleText.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount > 0) {
    jsonLd.wordCount = wordCount;
  }

  return jsonLd;
}

function getArticleDescription(article: Article): string {
  const leadParagraph = article.body.find(
    (block) => block.type === "paragraph" && block.lead,
  );
  const summary =
    leadParagraph?.type === "paragraph"
      ? leadParagraph.text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
      : article.subtitle.trim() || article.title;
  return summary.slice(0, 160);
}

function buildBreadcrumbJsonLd(article: Article): Record<string, unknown> {
  const canonicalUrl = `https://thehedgecollective.co.uk/perspectives/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://thehedgecollective.co.uk/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Perspectives",
        item: "https://thehedgecollective.co.uk/perspectives",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return { title: "Article | The Hedge Collective" };
  }

  const description = getArticleDescription(article);
  const defaultShareImage =
    "https://thehedgecollective.co.uk/og/share-og.png?v=2";
  const shareImage = article.cover_image_url ?? defaultShareImage;

  const canonicalUrl = `https://thehedgecollective.co.uk/perspectives/${article.slug}`;

  return {
    title: article.title,
    description,
    keywords: [
      article.category,
      "strategic intelligence",
      "The Hedge Collective",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url: canonicalUrl,
      section: article.category,
      ...(article.published_at ? { publishedTime: article.published_at } : {}),
      ...(article.updated_at ? { modifiedTime: article.updated_at } : {}),
      images: [{ url: shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [{ url: shareImage }],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = await getRelatedArticles(slug, article.category, 3);
  const articleJsonLd = buildArticleJsonLd(article);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(article);

  return (
    <main className="flex-1 bg-[#F4F0EA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <ArticleDetailSection article={article} related={related} />
    </main>
  );
}
