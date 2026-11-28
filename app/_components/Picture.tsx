import manifest from "@/lib/images.generated.json";

type Entry = { width: number; height: number; variants: { width: number; src: string }[] };
const images = manifest as Record<string, Entry>;

type Props = {
  file: string;
  alt: string;
  /** CSS sizes hint, e.g. "(min-width: 900px) 50vw, 100vw". */
  sizes?: string;
  /** true for the one above-the-fold image per page (loads eagerly, high priority). */
  priority?: boolean;
  className?: string;
};

// Responsive, lazy-loaded WebP image built from /images by scripts/build-images.mjs.
export default function Picture({ file, alt, sizes = "100vw", priority = false, className }: Props) {
  const img = images[file];
  if (!img) {
    if (process.env.NODE_ENV !== "production") console.warn(`[images] "${file}" is not in /images`);
    return null;
  }
  const largest = img.variants[img.variants.length - 1];
  const fallback = img.variants.find((v) => v.width >= 800) ?? largest;
  return (
    <img
      src={fallback.src}
      srcSet={img.variants.map((v) => `${v.src} ${v.width}w`).join(", ")}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
