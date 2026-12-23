import { Botanical } from "@/components/Botanical";
import { VideoSlot } from "@/components/VideoSlot";
import { videos } from "@/content/videos";

export function Hero() {
  return (
    <section className="hero overflow-hidden bg-linear-to-b from-blush to-blush-light">
      <div className="wrap grid items-center gap-x-16 gap-y-14 pt-14 pb-16 sm:pt-20 lg:min-h-[min(calc(100svh-77px),820px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:py-10">
        <div className="max-w-[600px]">
          <h1 className="display text-[clamp(2.625rem,1.2rem+4vw,4.75rem)] leading-[1.04]">
            Your invitation, made into a film
          </h1>
          <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed sm:text-[18px]">
            Choose a template, add your names, date and venue, and share the finished video on WhatsApp and
            Instagram.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#templates" className="btn btn-primary btn-lg">
              Browse templates
            </a>
            <a href="#how-it-works" className="btn btn-secondary btn-lg">
              See how it works
            </a>
          </div>
        </div>
        <div className="hero-stage relative mx-auto">
          <Botanical draw className="absolute top-1/2 left-1/2 w-[calc(var(--slot-h)*1.125)] max-w-none -translate-1/2" />
          <VideoSlot video={videos.hero} label="Hero video" />
        </div>
      </div>
    </section>
  );
}
