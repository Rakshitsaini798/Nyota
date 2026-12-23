import { VideoSlot } from "@/components/VideoSlot";
import { videos } from "@/content/videos";

const details = [
  ["Names", "Priya and Arjun"],
  ["Date", "Sunday, 14 February 2027"],
  ["Venue", "The family home, Nashik"],
];

/** Where each stem leaves its detail, and where it meets the video. */
const stems = [
  [42, 0],
  [126, 70],
  [210, 140],
];

export function Personalise() {
  return (
    <section className="wrap grid items-center gap-y-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div>
        <h2 className="display max-w-[11ch] text-[length:var(--text-h2)] leading-[1.1]">
          <span className="inline-block">Your names,</span> <span className="inline-block">your date,</span>{" "}
          <span className="inline-block">your venue</span>
        </h2>
        <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-pretty">
          What you type becomes part of the film itself, in the lettering of the template you chose. Write it in
          English, Hindi (<span lang="hi">हिन्दी</span>) or{" "}
          <span className="whitespace-nowrap">
            Marathi (<span lang="mr">मराठी</span>)
          </span>
          .
        </p>
        <div className="mt-10 flex">
          <dl className="w-full lg:w-[400px]">
            {details.map(([label, value]) => (
              <div key={label} className="flex h-[84px] flex-col justify-center border-t border-line last:border-b">
                <dt className="text-[14px]">{label}</dt>
                <dd className="display text-[22px] leading-tight sm:text-[24px]">{value}</dd>
              </div>
            ))}
          </dl>
          {/* Each detail grows into the video as a stem and opens where it arrives */}
          <div aria-hidden="true" className="relative hidden h-[253px] min-w-0 flex-1 lg:block">
            <svg
              viewBox="0 0 400 253"
              preserveAspectRatio="none"
              fill="none"
              stroke="var(--color-rose)"
              className="absolute inset-0 size-full"
            >
              {stems.map(([from, to]) => (
                <path
                  key={from}
                  vectorEffect="non-scaling-stroke"
                  d={`M16 ${from}C190 ${from} 210 ${to} 400 ${to}`}
                />
              ))}
            </svg>
            {stems.map(([from, to]) => (
              <span
                key={from}
                className="absolute -right-[7px] z-10 size-[13px] -translate-y-1/2 rounded-full border border-rose bg-white"
                style={{ top: to }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[280px] lg:max-w-none">
        <VideoSlot video={videos.personalise} label="Personalised video" />
      </div>
    </section>
  );
}
