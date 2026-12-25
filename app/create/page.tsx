import { Suspense } from "react";
import { Create } from "@/components/create/Create";
import { Progress } from "@/components/create/Progress";
import "@/components/create/create.css";
import { PageShell } from "@/components/PageShell";
import { meta } from "@/content/meta";

export const metadata = meta("/create", "Create your invitation video", "Choose a template, add your names, date and venue in English, Hindi or Marathi, and see them on a sample invitation.");

export default function Page() {
  return (
    <PageShell current="/create" className="create">
      <section className="band band-end">
        <h1 className="display">Create your video</h1>
        {/* What is shown depends on the address and on what this tab remembers, so it appears once both are read */}
        <Suspense
          fallback={
            <>
              <Progress step="template" chosen={false} ready={false} />
              <div className="step-wait" />
            </>
          }
        >
          <Create />
        </Suspense>
      </section>
    </PageShell>
  );
}
