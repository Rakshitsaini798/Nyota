import { PageShell } from "@/components/PageShell";
import { BrowsePart } from "@/components/templates/BrowsePart";
import { meta } from "@/content/meta";

export const metadata = meta(
  "/templates",
  "Video invitation templates for weddings, birthdays and more",
  "Browse invitation video templates for weddings, engagements, birthdays, parties, housewarmings and anniversaries, in English, Hindi and Marathi.",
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
