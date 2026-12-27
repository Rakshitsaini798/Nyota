import Link from "next/link";
import { allEvents } from "@/components/create/steps";
import { OccasionList } from "@/components/OccasionList";
import { PageShell } from "@/components/PageShell";
import { meta } from "@/content/meta";
import { soon } from "@/content/occasions";

export const metadata = meta(
  "/occasions",
  "Video invitations by occasion",
  "Invitation videos for weddings, engagements, haldi ceremonies and receptions. Choose your occasion to see its templates, or put all events in one video.",
);

export default function Page() {
  return (
    <PageShell>
      <section className="band band-top band-end split">
        <div className="top">
          <h1 className="display">
            Choose your <em>occasion</em>
          </h1>
          <p>
            Each one has its own templates. Celebrating more than one?{" "}
            <Link href={allEvents} className="text-link">
              Put all events in one video
            </Link>
          </p>
        </div>
        <div>
          <OccasionList />
          <p className="later">{soon.more}</p>
        </div>
      </section>
    </PageShell>
  );
}
