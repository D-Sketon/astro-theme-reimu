export type GalleryLinkOptions = {
  fallbackWidth?: number;
  fallbackHeight?: number;
  onSize?: (img: HTMLImageElement) => void;
};

export function createGalleryLink(
  img: HTMLImageElement,
  options: GalleryLinkOptions = {}
): HTMLAnchorElement {
  const { fallbackWidth = 800, fallbackHeight = 600, onSize } = options;
  const link = document.createElement("a");
  link.className = "article-gallery-item";
  link.href = img.src;
  link.target = "_blank";
  link.dataset.pswpWidth = String(
    img.naturalWidth || Number(img.getAttribute("width")) || fallbackWidth
  );
  link.dataset.pswpHeight = String(
    img.naturalHeight || Number(img.getAttribute("height")) || fallbackHeight
  );

  const updateSize = () => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    link.dataset.pswpWidth = String(img.naturalWidth);
    link.dataset.pswpHeight = String(img.naturalHeight);
    onSize?.(img);
  };

  if (img.complete && img.naturalWidth) {
    updateSize();
  } else {
    img.addEventListener("load", updateSize, { once: true });
  }

  return link;
}
