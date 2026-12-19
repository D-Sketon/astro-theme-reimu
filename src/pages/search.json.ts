import { getSortedPosts } from "../utils/posts";

export async function GET() {
  const sortedPosts = await getSortedPosts();
  const searchList = sortedPosts.map((post) => ({
    id: post.id,
    data: {
      title: post.data.title,
      description: post.data.description,
      keywords: post.data.keywords,
      pubDate: post.data.pubDate,
    },
  }));

  return new Response(JSON.stringify(searchList), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
