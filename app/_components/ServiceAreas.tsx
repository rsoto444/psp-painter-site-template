import { config } from "@/lib/site";

export default function ServiceAreas({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  if (!config.serviceAreas.length) return null;
  const H = headingLevel === 3 ? "h3" : "h2";
  return (
    <div className="areas">
      <H>Areas we serve</H>
      <ul className="area-list">
        {config.serviceAreas.map((a) => (
          <li key={a}>{a}, {config.state}</li>
        ))}
      </ul>
    </div>
  );
}
