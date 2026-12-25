import { ToConfirm } from "@/components/Detail";
import { Chat } from "@/components/help/Chat";
import { HelpShell } from "@/components/help/HelpShell";
import { details, whatsappLink } from "@/content/details";
import { meta } from "@/content/meta";

export const metadata = meta("/contact", "Contact us", "Ask Nyota about an invitation video on WhatsApp, or write us an email.");

export default function Page() {
  const { whatsapp, email, supportHours } = details;
  return (
    <HelpShell>
      <section className="band band-top reach">
        <div className="reach-words">
          <div className="top">
            <h1 className="display">
              Ask us <em>on WhatsApp</em>
            </h1>
            <p>The first line is already written for you. Add your question and send it.</p>
          </div>
          <div className="reach-main">
            <h2>WhatsApp</h2>
            <p className="display">{whatsapp ?? <ToConfirm />}</p>
            {whatsappLink && (
              <a href={whatsappLink} className="btn btn-big">
                Open the chat
              </a>
            )}
          </div>
          <dl className="reach-more">
            <div>
              <dt>Email</dt>
              <dd>{email ? <a href={`mailto:${email}`}>{email}</a> : <ToConfirm />}</dd>
            </div>
            <div>
              <dt>Support hours</dt>
              <dd>{supportHours ?? <ToConfirm />}</dd>
            </div>
          </dl>
        </div>
        <Chat />
      </section>
    </HelpShell>
  );
}
