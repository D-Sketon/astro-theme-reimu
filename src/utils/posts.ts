import { getCollection, type CollectionEntry } from "astro:content";
import getReadingTime from "reading-time";

export type BlogPost = CollectionEntry<"blog">;

export type ReadingStats = {
  words: number;
  minutes: number;
};

export type SiteStats = {
  postCount: number;
  categoryCount: number;
  tagCount: number;
  words: number;
  minutes: number;
};

let postsPromise: Promise<BlogPost[]> | null = null;
let sortedPostsPromise: Promise<BlogPost[]> | null = null;
let homePostsPromise: Promise<BlogPost[]> | null = null;
let siteStatsPromise: Promise<SiteStats> | null = null;
let tagStatsPromise: Promise<Map<string, number>> | null = null;
let categoryStatsPromise: Promise<Map<string, number>> | null = null;
const postReadingStatsCache = new WeakMap<BlogPost, ReadingStats>();

export function getPosts(): Promise<BlogPost[]> {
  if (!postsPromise) {
    postsPromise = getCollection("blog");
  }
  return postsPromise.then((posts) => [...posts]);
}

export async function getSortedPosts(): Promise<BlogPost[]> {
  if (!sortedPostsPromise) {
    sortedPostsPromise = getPosts().then((posts) =>
      posts.sort(
        (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
      )
    );
  }
  return [...(await sortedPostsPromise)];
}

export async function getHomePosts(): Promise<BlogPost[]> {
  if (!homePostsPromise) {
    homePostsPromise = getSortedPosts().then((posts) =>
      posts.sort(
        (a, b) => (b.data.sticky ? 1 : 0) - (a.data.sticky ? 1 : 0)
      )
    );
  }
  return [...(await homePostsPromise)];
}

export function getReadingStats(content: string): ReadingStats {
  const { words, minutes } = getReadingTime(content);
  return { words, minutes };
}

export function getPostReadingStats(post: BlogPost): ReadingStats {
  const cached = postReadingStatsCache.get(post);
  if (cached) return cached;

  const stats = getReadingStats(post.body ?? "");
  postReadingStatsCache.set(post, stats);
  return stats;
}

export function getSiteStats(): Promise<SiteStats> {
  if (!siteStatsPromise) {
    siteStatsPromise = getPosts().then((posts) => {
      let words = 0;
      let minutes = 0;
      const categories = new Set<string>();
      const tags = new Set<string>();

      for (const post of posts) {
        const stats = getPostReadingStats(post);
        words += stats.words;
        minutes += stats.minutes;
        post.data.categories?.forEach((category) => categories.add(category));
        post.data.tags?.forEach((tag) => tags.add(tag));
      }

      return {
        postCount: posts.length,
        categoryCount: categories.size,
        tagCount: tags.size,
        words,
        minutes,
      };
    });
  }
  return siteStatsPromise;
}

function countTaxonomy(posts: BlogPost[], field: "tags" | "categories") {
  const stats = new Map<string, number>();
  for (const post of posts) {
    const values = field === "tags" ? post.data.tags : post.data.categories;
    values?.forEach((value) => {
      stats.set(value, (stats.get(value) ?? 0) + 1);
    });
  }
  return stats;
}

export function getTagStats(): Promise<Map<string, number>> {
  if (!tagStatsPromise) {
    tagStatsPromise = getPosts().then((posts) => countTaxonomy(posts, "tags"));
  }
  return tagStatsPromise.then((stats) => new Map(stats));
}

export function getCategoryStats(): Promise<Map<string, number>> {
  if (!categoryStatsPromise) {
    categoryStatsPromise = getPosts().then((posts) =>
      countTaxonomy(posts, "categories")
    );
  }
  return categoryStatsPromise.then((stats) => new Map(stats));
}
