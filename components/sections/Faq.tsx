const questions = [
  [
    "Do I need any design skills?",
    "No. You choose a template and type in your details, and Nyota uses AI to make the video for you.",
  ],
  ["Which languages can I use?", "English, Hindi and Marathi."],
  ["How long does my video take?", "[TO CONFIRM] Delivery time."],
  ["Can I change the details after I finish?", "[TO CONFIRM] How many edits are allowed, and until when."],
  ["Can I get a refund?", "[TO CONFIRM] Refund policy."],
];

export function Faq() {
  return (
    <section id="questions" className="wrap py-20 sm:py-28">
      <div className="mx-auto max-w-[760px]">
        <h2 className="display text-[length:var(--text-h2)] leading-[1.1]">Common questions</h2>
        <div className="mt-8 border-b border-line">
          {questions.map(([q, a]) => (
            <details key={q} className="faq border-t border-line">
              <summary className="flex min-h-[68px] items-center justify-between gap-6 py-4">
                <h3 className="text-[17px] leading-snug font-medium text-ink sm:text-[18px]">{q}</h3>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--color-ink)" strokeWidth="1.25" className="faq-icon shrink-0" aria-hidden="true">
                  <path d="M8 1V15M1 8H15" />
                </svg>
              </summary>
              <p className="faq-answer max-w-[60ch] pr-10 pb-6 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
