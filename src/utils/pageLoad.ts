type Cleanup = () => void;

export function onPageLoad(init: () => void, cleanup?: Cleanup) {
  let active = false;

  const handlePageLoad = () => {
    if (active) return;
    active = true;
    init();
  };

  const handleBeforeSwap = () => {
    if (!active) return;
    active = false;
    cleanup?.();
  };

  document.addEventListener("astro:page-load", handlePageLoad);
  document.addEventListener("astro:before-swap", handleBeforeSwap);

  if (document.readyState !== "loading") {
    handlePageLoad();
  }
}
