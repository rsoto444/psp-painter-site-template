import Link from "next/link";
import Picture from "./Picture";
import { serviceCards, serviceHref } from "@/lib/site";

export default function ServiceCards({ exclude }: { exclude?: string }) {
  const cards = serviceCards.filter((s) => s.slug !== exclude);
  if (!cards.length) return null;
  return (
    <ul className="cards">
      {cards.map((s) => {
        const href = serviceHref(s);
        return (
          <li key={s.slug} className="card">
            <Picture file={s.image} alt={s.imageAlt} sizes="(min-width: 900px) 33vw, 100vw" />
            <div className="card-body">
              <h3>{href ? <Link href={href}>{s.name}</Link> : s.name}</h3>
              <p>{s.short}</p>
              {href && (
                <p className="card-more" aria-hidden="true">
                  Learn more
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
