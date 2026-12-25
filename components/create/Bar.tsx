import Link from "next/link";
import { type Step, steps } from "./steps";

/** One row above the studio: back, the four steps, and where the customer's work is kept. */
export function Bar({ step, chosen, ready, go }: { step: Step; chosen: boolean; ready: boolean; go?: (step: Step) => void }) {
  const now = steps.findIndex((s) => s.slug === step);
  const reach = !chosen ? 0 : ready ? 3 : 1;
  const arrow = (
    <>
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 6H1.5M6.2 1.2L1.4 6L6.2 10.8" />
      </svg>
      <span>Back</span>
    </>
  );
  return (
    <div className="bar">
      {now > 0 && go ? (
        <button type="button" className="bar-back press" aria-label={`Back to ${steps[now - 1].name.toLowerCase()}`} onClick={() => go(steps[now - 1].slug)}>
          {arrow}
        </button>
      ) : (
        <Link href="/" className="bar-back press" aria-label="Back to the homepage">
          {arrow}
        </Link>
      )}
      <nav aria-label="Steps">
        <ol role="list">
          {steps.map((s, i) => {
            const inside = (
              <>
                <b aria-hidden="true">
                  {i < now ? (
                    <svg width="11" height="9" viewBox="0 0 11 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1.2 4.8L4.1 7.6L9.8 1.3" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </b>
                <span>{s.name}</span>
              </>
            );
            return (
              <li key={s.slug} data-state={i < now ? "done" : i === now ? "now" : undefined}>
                {i !== now && i <= reach && go ? (
                  <button type="button" onClick={() => go(s.slug)}>
                    {inside}
                  </button>
                ) : (
                  <div aria-current={i === now ? "step" : undefined}>{inside}</div>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="bar-saved">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8" cy="8" r="7" />
          <path d="M5 8.3L7.1 10.3L11 6" />
        </svg>
        <span>
          Saved<i> in this tab</i>
        </span>
      </p>
    </div>
  );
}
