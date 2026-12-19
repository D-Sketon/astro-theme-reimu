export function satteriLazyLoadImage() {
  return {
    name: "satteri-lazy-load-image",
    element: {
      filter: ["img"],
      visit(node, ctx) {
        ctx.setProperty(node, "loading", "lazy");
      },
    },
  };
}
