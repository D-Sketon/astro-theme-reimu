import rss from "@astrojs/rss";

import { SITE } from "../utils/config";
import { getSortedPosts } from "../utils/posts";
import { urlFor } from "../utils/urlFor";

export async function GET(context) {
  const sortedPosts = await getSortedPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: sortedPosts.map((post) => ({
      ...post.data,
      link: urlFor(`blog/${post.id}/`),
    })),
  });
}
