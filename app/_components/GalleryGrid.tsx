import Picture from "./Picture";
import type { GalleryImage } from "@/lib/types";

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  if (!images.length) return null;
  return (
    <ul className="gallery">
      {images.map((g) => (
        <li key={g.file}>
          <figure>
            <Picture file={g.file} alt={g.alt} sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw" />
            {g.caption && <figcaption>{g.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
