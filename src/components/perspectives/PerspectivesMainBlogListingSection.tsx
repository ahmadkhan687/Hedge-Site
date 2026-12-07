import PerspectivesBlogClient from "@/components/perspectives/PerspectivesBlogClient";
import { getPublishedArticlesListing } from "@/lib/articles-api";

export default async function PerspectivesMainBlogListingSection() {
  const articles = await getPublishedArticlesListing();
  return <PerspectivesBlogClient articles={articles} />;
}
