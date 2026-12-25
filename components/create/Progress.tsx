import { type Step, steps } from "./steps";

/** Where the customer is, on the gold line of "How it works". Steps that can be opened are buttons. */
export function Progress({ step, chosen, ready, go }: { step: Step; chosen: boolean; ready: boolean; go?: (step: Step) => void }) {
  const now = steps.findIndex((s) => s.slug === step);
  const reach = !chosen ? 0 : ready ? 3 : 1;
  return (
    <nav aria-label="Steps" className="progress">
      <ol role="list">
        {steps.map((s, i) => {
          const inside = (
            <>
              <b aria-hidden="true">
                {i < now ? (
                  <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1.5 6.5L5.5 10.5L13.5 1.5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </b>
              {s.name}
            </>
          );
          return (
            <li key={s.slug} data-state={i < now ? "done" : i === now ? "now" : undefined}>
              {i !== now && i <= reach && go ? (
                <button type="button" className="press" onClick={() => go(s.slug)}>
                  {inside}
                </button>
              ) : (
                <span aria-current={i === now ? "step" : undefined}>{inside}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
