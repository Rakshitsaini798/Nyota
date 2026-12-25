import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OccasionList } from "@/components/OccasionList";
import { PageShell } from "@/components/PageShell";
import { Scene } from "@/components/Scene";
import { BrowsePart } from "@/components/templates/BrowsePart";
import { meta } from "@/content/meta";
import { occasions } from "@/content/occasions";

// Every occasion is a finished page made in advance, so there is no loading state to show
export const instant = false;
export const generateStaticParams = () => occasions.map(({ slug }) => ({ slug }));

type Props = PageProps<"/occasions/[slug]">;
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return occasions.find((o) => o.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await find(params);
  return o ? meta(`/occasions/${o.slug}`, `${o.one} invitation videos`, o.about) : { title: "Page not found | Nyota" };
}

export default async function Page({ params }: Props) {
  const o = await find(params);
  if (!o) notFound();
  return (
    <PageShell current={`/occasions/${o.slug}`}>
      <section className="band band-end occasion">
        {/* The homepage invitation, opened at this page */}
        <div className={`spread tone-${o.slug}`}>
          <div className="spread-words">
            <h1 className="display">{o.name}</h1>
            <p>{o.intro}</p>
          </div>
          <Scene of={o.name} />
        </div>
        <BrowsePart only={o.slug} />
      </section>
      <section className="band band-blush split" aria-labelledby="others">
        <h2 id="others" className="display" data-rise="">
          Other <em>occasions</em>
        </h2>
        <div data-rise="">
          <OccasionList without={o.slug} />
        </div>
      </section>
    </PageShell>
  );
}
