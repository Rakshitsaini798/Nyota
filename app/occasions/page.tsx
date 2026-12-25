import { OccasionList } from "@/components/OccasionList";
import { PageShell } from "@/components/PageShell";
import { meta } from "@/content/meta";

export const metadata = meta(
  "/occasions",
  "Video invitations by occasion",
  "Invitation videos for weddings, engagements, birthdays, parties, housewarmings and anniversaries. Choose your occasion to see its templates.",
);

export default function Page() {
  return (
    <PageShell current="/occasions">
      <section className="band band-top band-end split">
        <div className="top">
          <h1 className="display">
            Choose your <em>occasion</em>
          </h1>
          <p>Each one has its own templates and asks only for the details it needs.</p>
        </div>
        <OccasionList />
      </section>
    </PageShell>
  );
}
