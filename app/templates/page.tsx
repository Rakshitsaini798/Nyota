import { PageShell } from "@/components/PageShell";
import { BrowsePart } from "@/components/templates/BrowsePart";
import { meta } from "@/content/meta";

export const metadata = meta(
  "/templates",
  "Video invitation templates for every wedding event",
  "Browse invitation video templates for weddings, engagements, haldi ceremonies and receptions, or for all events in one video, in English, Hindi and Marathi.",
);

export default function Page() {
  return (
    <PageShell>
      <section className="band band-top band-end">
        <BrowsePart />
      </section>
    </PageShell>
  );
}
