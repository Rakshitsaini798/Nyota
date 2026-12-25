import Link from "next/link";
import { Detail } from "@/components/Detail";
import { Legal, type Part } from "@/components/help/Legal";
import { meta } from "@/content/meta";

export const metadata = meta("/privacy", "Your privacy", "What the Nyota website does with your details today: they stay in your browser tab, and nothing you type in Create is sent to us.");

// Every sentence describes the code as it is. When something new is stored or sent, this page has to change first:
//   what Create keeps       components/create/draft.ts
//   what the address shows  components/create/steps.ts and components/templates/Browse.tsx
//   the hero's opening      components/hero/HeroLife.tsx
const parts: Part[] = [
  {
    id: "create",
    name: "What you type in Create",
    text: (
      <>
        <p>
          Names, families, the date, the time, the venue and your message stay in your browser tab. They are kept there so that nothing is lost when you change a step or refresh the page. They are not
          sent to us or to anyone else.
        </p>
        <p>Closing the tab clears them. If you ask your browser to bring back a closed tab, it may bring them back too. On a shared computer, close the tab when you are done.</p>
      </>
    ),
  },
  {
    id: "address",
    name: "What the web address shows",
    text: (
      <p>
        The address of a page can hold the template you chose, the step you are on, and the words and filters you used to search the templates. It never holds a name, a date or a venue from Create.
        Please don’t type personal details in the search box.
      </p>
    ),
  },
  {
    id: "cookies",
    name: "Cookies and tracking",
    text: (
      <p>
        This website sets no cookies. It has no advertising, no visitor statistics and no tracking from other companies. Besides your details, your browser tab remembers one more thing: that you have
        already seen the opening on the homepage, so that it does not play twice.
      </p>
    ),
  },
  {
    id: "hosting",
    name: "What the website’s host sees",
    text: (
      <>
        <p>
          When you open a page, your browser asks a computer for it. As with any website, that computer sees your internet address, the page you asked for and the kind of browser you use. It is run by
          the company that hosts the website.
        </p>
        <dl>
          <div>
            <dt>Hosting company</dt>
            <dd>
              <Detail of="host" />
            </dd>
          </div>
        </dl>
      </>
    ),
  },
  {
    id: "writing-to-us",
    name: "When you write to us",
    text: (
      <p>
        If you send us a message on WhatsApp or by email, we receive what you write and the number or address you write from. WhatsApp and your email service handle the message under their own rules.
      </p>
    ),
  },
  {
    id: "ordering",
    name: "When ordering opens",
    text: (
      <p>
        To make a video, we will need to receive your details. Before the first order can be placed, this part will explain what is sent, who can see it, how long it is kept and how you can have it
        deleted.
      </p>
    ),
  },
  {
    id: "who",
    name: "Who is responsible",
    text: (
      <p>
        <Detail of="business" />, in <Detail of="city" />. For any question about your privacy, use the <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function Page() {
  return (
    <Legal
      title={
        <>
          Your privacy, <em>in plain words</em>
        </>
      }
      intro="What this website does with your information today. In short: what you type in Create never leaves your browser tab."
      parts={parts}
    />
  );
}
