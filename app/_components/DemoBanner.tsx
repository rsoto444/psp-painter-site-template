import { config } from "@/lib/site";

export default function DemoBanner() {
  if (!config.flags.demoMode) return null;
  return (
    <div className="demo-banner" role="note">
      Demo site. Sample business and sample content.
    </div>
  );
}
