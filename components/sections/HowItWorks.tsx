const steps = [
  ["Choose a template", "Find one that suits your occasion and your family."],
  ["Add your details", "Type the names, date and venue just as you want them to appear."],
  ["Preview your video", "Check every spelling, date and time before you finish."],
  ["Download and share", "Save it to your phone, then send it on WhatsApp or post it on Instagram."],
];

/** Set like the printed programme handed out at a wedding. */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-linear-to-b from-blush to-blush-light py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-[680px] rounded-xl border border-line bg-white p-2 sm:p-3">
          <div className="rounded-lg border border-line px-5 py-12 text-center sm:px-16 sm:py-16">
            <h2 className="display text-[length:var(--text-h2)] leading-[1.1]">How it works</h2>
            <ol className="mt-10 sm:mt-12">
              {steps.map(([title, text], i) => (
                <li key={title}>
                  {i > 0 && (
                    <svg width="9" height="49" viewBox="0 0 9 49" fill="none" stroke="var(--color-rose)" className="mx-auto my-4" aria-hidden="true">
                      <path d="M4.5 0V20M4.5 29V49" />
                      <circle cx="4.5" cy="24.5" r="4" />
                    </svg>
                  )}
                  <h3 className="display text-[24px] leading-tight sm:text-[28px]">{title}</h3>
                  <p className="mx-auto mt-2 max-w-[38ch] leading-relaxed text-balance">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
