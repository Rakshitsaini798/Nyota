import Link from "next/link";
import { Answers } from "@/components/help/Answers";
import { HelpShell } from "@/components/help/HelpShell";
import { faq } from "@/content/faq";
import { meta } from "@/content/meta";

export const metadata = meta(
  "/faq",
  "Questions about video invitations",
  "Answers about making an invitation video with Nyota: templates, previews, languages, your details, delivery, changes, payment and refunds.",
);

export default function Page() {
  return (
    <HelpShell>
      <section className="band band-top band-end">
        <h1 className="display">
          Your questions, <em>answered</em>
        </h1>
        <Answers>
          {faq.map(({ name, questions }) => (
            <section key={name} className="asks split" aria-labelledby={questions[0].id + "-group"}>
              <h2 id={questions[0].id + "-group"} className="display">
                {name}
              </h2>
              <div>
                {questions.map(({ id, q, a }) => (
                  <details key={id} id={id} className="ask">
                    <summary>
                      <h3>{q}</h3>
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M9 2V16M2 9H16" />
                      </svg>
                    </summary>
                    <div className="ask-body">
                      <div>
                        <p>{a}</p>
                        <button type="button" className="ask-copy" aria-live="polite">
                          <span>Copy link</span>
                        </button>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </Answers>
      </section>
      <section className="band ask-more" aria-label="Contact">
        <p>
          Not answered here? <Link href="/contact">Contact us</Link>
        </p>
      </section>
    </HelpShell>
  );
}
