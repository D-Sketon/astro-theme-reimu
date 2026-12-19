import { getCategoryStats } from "./posts";
import { taxonomyPath } from "./taxonomy";

export default async function parseHomeCategories(categories: string) {
  const counts = await getCategoryStats();

  return {
    url: taxonomyPath("categories", categories),
    name: categories,
    count: counts.get(categories) || 0,
  };
}
