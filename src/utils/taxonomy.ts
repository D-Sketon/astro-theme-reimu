import type { PaginateFunction } from "astro";
import type { CollectionEntry } from "astro:content";

import { getPosts } from "./posts";
import { urlFor } from "./urlFor";

export type TaxonomyKind = "categories" | "tags";

export const taxonomyPath = (kind: TaxonomyKind, name: string): string =>
  `${kind}/${encodeURIComponent(name)}`;

export const taxonomyUrl = (
  kind: TaxonomyKind,
  name: string,
  absolute = false
): string => urlFor(taxonomyPath(kind, name), absolute);

export async function buildTaxonomyPaths(
  kind: TaxonomyKind,
  paginate: PaginateFunction,
  pageSize = 10
) {
  const posts = await getPosts();
  const grouped = new Map<string, CollectionEntry<"blog">[]>();

  for (const post of posts) {
    const values = post.data[kind];
    if (!Array.isArray(values)) continue;

    for (const value of values) {
      const entries = grouped.get(value);
      if (entries) {
        entries.push(post);
      } else {
        grouped.set(value, [post]);
      }
    }
  }

  const names = [...grouped.keys()];
  const paramKey = kind === "categories" ? "category" : "tag";

  return [...grouped.entries()].flatMap(([name, entries]) => {
    entries.sort(
      (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
    );
    return paginate(entries, {
      params: { [paramKey]: name },
      props: { [kind]: names },
      pageSize,
    });
  });
}
