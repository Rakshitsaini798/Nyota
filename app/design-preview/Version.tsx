import type { ComponentType, CSSProperties, ReactNode } from "react";
import { Frame } from "@/components/art/Frame";
import { HeroBack, HeroFront } from "@/components/art/HeroScene";
import { Cake, Doorway, Lights, Mandap, Rings, Stems } from "@/components/art/occasions";
import { Pattern } from "@/components/art/Pattern";
import { Logo } from "@/components/Logo";
import { VideoSlot } from "@/components/VideoSlot";
import { occasionInfo, type OccasionInfo } from "@/content/occasions";
import { templates, videos } from "@/content/videos";

const art: Record<string, ComponentType<{ className?: string }>> = {
  weddings: Mandap,
  engagements: Rings,
  birthdays: Cake,
  parties: Lights,
  housewarmings: Doorway,
  anniversaries: Stems,
};

const featured = [
  [templates[0], "arch"],
  [templates[1], "envelope"],
  [templates[5], "scallop"],
] as const;

const occasionVars = ({ colour, accent }: OccasionInfo) =>
  ({
    "--o": `var(--color-${colour})`,
    "--o-soft": `var(--color-${colour}-soft)`,
    "--o-on": colour === "marigold" ? "var(--color-ink)" : "var(--color-white)",
    "--x": `var(--color-${accent})`,
    "--x-soft": `var(--color-${accent}-soft)`,
  }) as CSSProperties;

const occasionOf = (name: string) => occasionInfo.find((o) => o.name === name)!;

/* The same words in every version, so only the design changes */

function HeroText({ className = "" }: { className?: string }) {
  return (
    <div className={`dp-text ${className}`}>
      <h2 className="display dp-title">Your invitation, made into a film</h2>
      <p className="dp-lead">
        Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.
      </p>
      <div className="dp-buttons">
        <a href="/templates" className="btn btn-lg dp-primary">
          Browse templates
        </a>
        <a href="/how-it-works" className="btn btn-lg dp-secondary">
          See how it works
        </a>
      </div>
    </div>
  );
}

function Stage() {
  return (
    <div className="dp-stage">
      <HeroBack />
      <div className="dp-slot">
        <VideoSlot video={videos.hero} label="Hero video" />
      </div>
      <HeroFront />
    </div>
  );
}

function More({ children }: { children: ReactNode }) {
  return (
    <span className="dp-more" aria-hidden="true">
      {children}
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 6H17M12 1L17 6L12 11" />
      </svg>
    </span>
  );
}

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="display text-[length:var(--text-h2)] leading-[1.1]">{children}</h2>
);

const ViewAll = () => (
  <a href="/templates" className="btn btn-lg dp-section-btn">
    View all templates
  </a>
);

/* A. Text beside the envelope, occasions as an illustrated list, loose row of frames */
function SoftFestive() {
  return (
    <>
      <section className="a-hero dp-hero">
        <div className="wrap a-hero-grid">
          <HeroText />
          <div className="dp-stage-wrap">
            <Stage />
          </div>
        </div>
        <div className="a-edge" aria-hidden="true" />
      </section>

      <section className="wrap py-16 sm:py-24">
        <Heading>What are you celebrating?</Heading>
        <ul className="a-list">
          {occasionInfo.map((o) => {
            const Picture = art[o.slug];
            return (
              <li key={o.slug} style={occasionVars(o)}>
                <a href={`/occasions/${o.slug}`} className="dp-occasion a-item press">
                  <span className="a-art">
                    <Picture />
                  </span>
                  <span>
                    <span className="display a-name">{o.name}</span>
                    <span className="a-line">{o.line}</span>
                    <More>See templates</More>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-ivory">
        <div className="wrap a-templates py-16 sm:py-24">
          <div>
            <Heading>Featured templates</Heading>
            <div className="mt-7">
              <ViewAll />
            </div>
          </div>
          <ul className="a-frames">
            {featured.map(([t, kind]) => (
              <li key={t.id} style={occasionVars(occasionOf(t.occasion))}>
                <a href={`/templates/${t.id}`} className="a-template press">
                  <Frame kind={kind}>
                    <VideoSlot video={t} label="Template video" />
                  </Frame>
                  <span className="display dp-tname mt-5">{t.title}</span>
                  <span className="dp-tmeta">
                    <span className="dp-chip">{t.occasion}</span>
                    Placeholder name
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* B. Two colour blocks with the envelope first, a filled mosaic, solid template cards */
function RichCelebration() {
  return (
    <>
      <section className="b-hero dp-hero">
        <div className="b-words">
          <Pattern id="b-words" className="b-pattern" />
          <HeroText className="relative" />
        </div>
        <div className="b-scene">
          <Stage />
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <Heading>What are you celebrating?</Heading>
        <ul className="b-grid">
          {occasionInfo.map((o) => {
            const Picture = art[o.slug];
            return (
              <li key={o.slug} style={occasionVars(o)}>
                <a href={`/occasions/${o.slug}`} className="dp-occasion b-card press">
                  <span className="b-card-text">
                    <span className="display b-name">{o.name}</span>
                    <span className="b-line">{o.line}</span>
                    <More>See templates</More>
                  </span>
                  <span className="b-card-art">
                    <Picture />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="b-band">
        <div className="wrap py-16 sm:py-24">
          <div className="b-band-head">
            <Heading>Featured templates</Heading>
            <ViewAll />
          </div>
          <ul className="b-templates">
            {featured.map(([t, kind]) => (
              <li key={t.id} style={occasionVars(occasionOf(t.occasion))}>
                <a href={`/templates/${t.id}`} className="b-template press">
                  <Pattern id={`b-${t.id}`} className="b-pattern" />
                  <span className="b-template-frame">
                    <Frame kind={kind}>
                      <VideoSlot video={t} label="Template video" />
                    </Frame>
                  </span>
                  <span className="b-template-text">
                    <span className="display dp-tname">{t.title}</span>
                    <span className="mt-1 block text-[15px]">{t.occasion}</span>
                    <span className="block text-[14px]">Placeholder name</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* C. Everything centred: lit windows in the hero, a row of arches, a raised middle frame */
function RoyalEvening() {
  return (
    <>
      <section className="c-hero dp-hero">
        <Pattern id="c-hero" className="c-pattern" />
        <div className="wrap relative">
          <HeroText className="c-text" />
        </div>
        <div className="c-windows">
          <div className="c-window c-side">
            <Stems />
          </div>
          <div className="c-centre">
            <div className="c-window" />
            <Stage />
          </div>
          <div className="c-window c-side">
            <Stems />
          </div>
        </div>
        <div className="c-edge" aria-hidden="true" />
      </section>

      <section className="c-occasions">
        <Pattern id="c-occasions" className="c-pattern" />
        <div className="wrap relative py-16 text-center sm:py-24">
          <Heading>What are you celebrating?</Heading>
          <ul className="c-row">
            {occasionInfo.map((o) => {
              const Picture = art[o.slug];
              return (
                <li key={o.slug} style={occasionVars(o)}>
                  <a href={`/occasions/${o.slug}`} className="dp-occasion c-arch press">
                    <span className="c-arch-art">
                      <Picture />
                    </span>
                    <span className="display c-name">{o.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-blush">
        <div className="wrap py-16 text-center sm:py-24">
          <Heading>Featured templates</Heading>
          <ul className="c-templates">
            {featured.map(([t]) => (
              <li key={t.id} style={occasionVars(occasionOf(t.occasion))}>
                <a href={`/templates/${t.id}`} className="c-template press">
                  <Frame kind="arch">
                    <VideoSlot video={t} label="Template video" />
                  </Frame>
                  <span className="display dp-tname mt-6">{t.title}</span>
                  <span className="dp-tmeta justify-center">
                    <span className="dp-chip">{t.occasion}</span>
                    Placeholder name
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ViewAll />
        </div>
      </section>
    </>
  );
}

const bodies = { a: SoftFestive, b: RichCelebration, c: RoyalEvening };

export function Version({ v }: { v: "a" | "b" | "c" }) {
  const Body = bodies[v];
  return (
    <div className={`dp dp-${v}`}>
      <div className="border-b border-line bg-white">
        <div className="wrap flex h-16 items-center sm:h-[76px]">
          <Logo />
          <div className="ml-8 hidden gap-[5px] text-[14px] font-semibold text-slate lg:flex">
            {["Home", "Templates", "Occasions", "How it works"].map((n, i) => (
              <span key={n} className={`flex h-[33px] items-center rounded-full px-[14.5px] ${i ? "" : "bg-sand text-ink"}`}>
                {n}
              </span>
            ))}
          </div>
          <a href="/create" className="btn dp-header-btn ml-auto">
            Create your video
          </a>
        </div>
      </div>
      <Body />
    </div>
  );
}
