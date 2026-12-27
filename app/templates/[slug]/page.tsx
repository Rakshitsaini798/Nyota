import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { addressOf, allEvents } from "@/components/create/steps";
import { FaqLink } from "@/components/FaqLink";
import { OwnButton } from "@/components/header/OwnButton";
import { PageShell } from "@/components/PageShell";
import { Card } from "@/components/templates/Card";
import { Reel } from "@/components/templates/Reel";
import { SceneSlot } from "@/components/templates/SceneSlot";
import { partsOf } from "@/content/fields";
import { languageNames } from "@/content/languages";
import { meta } from "@/content/meta";
import { occasionOf } from "@/content/occasions";
import { isSeveral, madeFor, priceOf, related, templateOf, templates } from "@/content/templates";

// Every template is a finished page made in advance, so there is no loading state to show
export const instant = false;
export const generateStaticParams = () => templates.map(({ slug }) => ({ slug }));

type Props = PageProps<"/templates/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = templateOf((await params).slug);
  if (!t) return { title: "Page not found | Nyota" };
  const languages = languageNames(t.languages).replace(/, (?=\w+$)/, " and ");
  const style = t.style.toLowerCase();
  if (t.occasion === "all")
    return meta(
      `/templates/${t.slug}`,
      `${t.name}, all events in one invitation video`,
      `${t.name} is a ${style} invitation video for up to ${t.events} events, such as the haldi, engagement, wedding and reception, in ${languages}. Add your own details and share it on WhatsApp.`,
    );
  const one = occasionOf(t.occasion).one.toLowerCase();
  return meta(
    `/templates/${t.slug}`,
    `${t.name}, ${/^[aeiou]/.test(one) ? "an" : "a"} ${one} invitation video`,
    `${t.name} is ${/^[aeiou]/.test(style) ? "an" : "a"} ${style} ${one} invitation video in ${languages}. Add your own details and share it on WhatsApp.`,
  );
}

export default async function Page({ params }: Props) {
  const t = templateOf((await params).slug);
  if (!t) notFound();
  const several = isSeveral(t);
  /** "Date" is asked for each of several events. */
  const need = partsOf("needed").map((part) => (several && part !== "Both names" ? `${part} of each event` : part));
  return (
    <PageShell className="detail">
      <section className="band band-top band-end film">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol role="list">
            <li>
              <Link href="/templates">Templates</Link>
            </li>
            <li>
              <Link href={t.occasion === "all" ? allEvents : `/occasions/${t.occasion}`}>{madeFor(t)}</Link>
            </li>
          </ol>
        </nav>
        <div className="film-name">
          <h1 className="display">{t.name}</h1>
          {t.placeholder && <p className="tag">Placeholder name and video</p>}
        </div>
        <div className="film-video">
          <Reel template={t} kind="stage" />
        </div>
        <div className="film-facts">
          <dl>
            <div>
              <dt>Events</dt>
              <dd>
                {several ? (
                  `Up to ${t.events} in one video, each with its own scene: haldi, engagement, wedding, reception, or one of your own`
                ) : (
                  <>
                    One, made for {t.occasion === "haldi" ? "a haldi" : madeFor(t).toLowerCase()}
                    <Link href={allEvents} className="text-link film-more">
                      Have more events? See designs for all of them
                    </Link>
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{languageNames(t.languages)}</dd>
            </div>
            <div>
              <dt>Made for</dt>
              <dd>Phones, ready for WhatsApp and Instagram</dd>
            </div>
            <div>
              <dt>You can change</dt>
              <dd>
                {partsOf()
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
              <Link href={addressOf(t.slug)} className="btn btn-big">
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
            {need.map((part) => (
              <li key={part}>{part}</li>
            ))}
            <li>The language you want it in</li>
          </ul>
        </div>
        <div className="stills" role="group" aria-label="Scenes from the video" data-rise="">
          {t.scenes.map((src, i) => (
            <SceneSlot key={i} src={src} name={t.name} n={i + 1} />
          ))}
        </div>
      </section>

      <section className="band band-end alike" aria-labelledby="alike">
        <h2 id="alike" className="display" data-rise="">
          More <em>like this</em>
        </h2>
        <ul role="list" className="gallery">
          {related(t).map((o) => (
            <Card key={o.slug} t={o} rise />
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
