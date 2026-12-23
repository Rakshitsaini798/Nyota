const benefits = [
  ["No design skills needed", "The layout, lettering and movement are already done. You only add your details."],
  ["Everyone at home can read it", "Make it in English, Hindi or Marathi, whichever your guests know best."],
  ["You see it before they do", "Preview the video with your own details and fix a spelling before anyone else notices."],
];

export function Why() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="wrap">
        <h2 className="display text-[length:var(--text-h2)] leading-[1.1]">Why make it with Nyota</h2>
        <div className="mt-10 grid gap-x-16 gap-y-12 sm:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col rounded-xl border border-line bg-white">
            {/* A message in a family group, with the invitation attached */}
            <div aria-hidden="true" className="flex flex-1 flex-col justify-center gap-3 rounded-t-xl bg-sand px-5 py-10 sm:px-12">
              <div className="w-full max-w-[300px] self-end rounded-xl rounded-br-sm border border-line bg-white p-2">
                <div className="flex aspect-video items-center justify-center rounded-lg bg-blush">
                  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="var(--color-slate)">
                    <circle cx="24" cy="24" r="23" />
                    <path d="M20 16.5L32 24L20 31.5Z" strokeWidth="1.25" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="px-2 pt-3 pb-2 text-[15px] leading-snug text-ink">
                  Priya and Arjun are getting married! Please come and celebrate with us.
                </p>
              </div>
              <p className="self-start rounded-xl rounded-bl-sm border border-line bg-white px-4 py-3 text-[15px] leading-snug text-ink">
                We will be there!
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="display text-[26px] leading-tight sm:text-[30px]">Easy to send on WhatsApp</h3>
              <p className="mt-2 max-w-[52ch] leading-relaxed">
                Your invitation is one video. Send it to the family group or to each guest, like any other video on
                your phone.
              </p>
            </div>
          </div>
          <ul className="flex flex-col justify-between gap-y-10 lg:py-4">
            {benefits.map(([title, text]) => (
              <li key={title}>
                <h3 className="display text-[26px] leading-tight sm:text-[30px]">{title}</h3>
                <p className="mt-2 max-w-[44ch] leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
