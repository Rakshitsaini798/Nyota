import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqLink } from "@/components/FaqLink";
import { OwnButton } from "@/components/header/OwnButton";
import { PageShell } from "@/components/PageShell";
import { Gallery } from "@/components/templates/Gallery";
import { SceneSlot } from "@/components/templates/SceneSlot";
import { VideoSlot } from "@/components/VideoSlot";
import { partsOf } from "@/content/fields";
import { languageNames } from "@/content/languages";
import { meta } from "@/content/meta";
import { occasionOf } from "@/content/occasions";
import { priceOf, related, shapeOf, templateOf, templates, videoOf } from "@/content/templates";

// Every template is a finished page made in advance, so there is no loading state to show
export const instant = false;
export const generateStaticParams = () => templates.map(({ slug }) => ({ slug }));

type Props = PageProps<"/templates/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = templateOf((await params).slug);
  if (!t) return { title: "Page not found | Nyota" };
  const one = occasionOf(t.occasion).one.toLowerCase();
  return meta(
    `/templates/${t.slug}`,
    `${t.name}, ${/^[aeiou]/.test(one) ? "an" : "a"} ${one} invitation video`,
    `${t.name} is a ${t.style.toLowerCase()} ${one} invitation video in ${languageNames(t.languages).replace(/, (?=\w+$)/, " and ")}. Add your own details and share it on WhatsApp.`,
  );
}

export default async function Page({ params }: Props) {
  const t = templateOf((await params).slug);
  if (!t) notFound();
  const occasion = occasionOf(t.occasion);
  const shape = shapeOf(t);
  return (
    <PageShell className="detail">
      <section className={`band band-top band-end film film-${shape.slug}`}>
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol role="list">
            <li>
              <Link href="/templates">Templates</Link>
            </li>
            <li>
              <Link href={`/occasions/${occasion.slug}`}>{occasion.name}</Link>
            </li>
          </ol>
        </nav>
        <div className="film-name">
          <h1 className="display">{t.name}</h1>
          {t.placeholder && <p className="tag">Placeholder name and video</p>}
        </div>
        <div className="film-video">
          <div className="card-frame">
            <VideoSlot video={videoOf(t)} label="Template video" />
          </div>
        </div>
        <div className="film-facts">
          <dl>
            <div>
              <dt>Occasion</dt>
              <dd>{occasion.name}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{languageNames(t.languages)}</dd>
            </div>
            <div>
              <dt>Video shape</dt>
              <dd>
                {shape.name}, {shape.ratio}. {shape.use}
              </dd>
            </div>
            <div>
              <dt>You can change</dt>
              <dd>
                {partsOf(t.fields)
                  .join(", ")
                  .toLowerCase()
                  .replace(/^./, (a) => a.toUpperCase())}
              </dd>
            </div>
            {priceOf(t) && (
              <div>
                <dt>Price</dt>
                <dd>{priceOf(t)}</dd>
              </div>
            )}
          </dl>
          <div className="film-use">
            <OwnButton>
              <Link href={`/create?template=${t.slug}`} className="btn btn-big">
                Use this template
              </Link>
            </OwnButton>
          </div>
          <FaqLink />
        </div>
      </section>

      <section className="band band-blush split split-late" aria-labelledby="need">
        <div data-rise="">
          <h2 id="need" className="display">
            What <em>you’ll need</em>
          </h2>
          <ul className="need">
            {partsOf(t.fields, "needed").map((part) => (
              <li key={part}>{part}</li>
            ))}
            <li>The language you want it in</li>
          </ul>
        </div>
        <div className={`stills stills-${shape.slug}`} role="group" aria-label="Scenes from the video" data-rise="">
          {t.scenes.map((src, i) => (
            <SceneSlot key={i} src={src} name={t.name} n={i + 1} ratio={t.shape} />
          ))}
        </div>
      </section>

      <section className="band band-end alike" aria-labelledby="alike">
        <h2 id="alike" className="display" data-rise="">
          More <em>like this</em>
        </h2>
        <Gallery list={related(t)} rise />
      </section>
    </PageShell>
  );
}
