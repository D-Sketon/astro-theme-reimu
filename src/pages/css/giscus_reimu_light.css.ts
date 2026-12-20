import type { APIRoute } from "astro";

import { generateGiscusTheme } from "../../utils/giscusTheme";

export const GET: APIRoute = () =>
  new Response(generateGiscusTheme("light"), {
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
