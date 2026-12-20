export function satteriTableWrapper() {
  return {
    name: "satteri-table-wrapper",
    element: {
      filter: ["table"],
      visit(node, ctx) {
        ctx.wrapNode(node, {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrapper"] },
          children: [],
        });
      },
    },
  };
}
