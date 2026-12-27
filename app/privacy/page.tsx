import Link from "next/link";
import { Detail } from "@/components/Detail";
import { Legal, type Part } from "@/components/help/Legal";
import { meta } from "@/content/meta";

export const metadata = meta("/privacy", "Your privacy", "What the Nyota website does with your details and photos today: they stay on your own device, and nothing you add in Create is sent to us.");

// Every sentence describes the code as it is. When something new is stored or sent, this page has to change first:
//   what Create keeps       components/create/draft.ts, and photos in components/create/photos/store.ts and read.ts
//   what the address shows  components/create/steps.ts and components/templates/Browse.tsx
//   the hero's opening      components/hero/HeroLife.tsx
const parts: Part[] = [
  {
    id: "create",
    name: "What you type in Create",
    text: (
      <>
        <p>
          Names, families, your events with their days, times and venues, and your message stay in your browser tab. They are kept there so that nothing is lost when you change a step or refresh the
          page. They are not sent to us or to anyone else.
        </p>
        <p>Closing the tab clears them. If you ask your browser to bring back a closed tab, it may bring them back too.</p>
      </>
    ),
  },
  {
    id: "photos",
    name: "Photos you add in Create",
    text: (
      <>
        <p>
          Your photos are not uploaded. The website makes a smaller copy of each one and keeps it in your browser’s own storage, on your device. The copy does not hold the hidden information that
          phones put in a photo, such as where and when it was taken. Your own photo stays as it was. To place it well in its frame, the page looks for a face in it. That happens on your device too,
          and what it finds is not kept.
        </p>
        <p>
          Closing the tab does not delete these copies. Each one is deleted 24 hours after you added it. A website can only do that while it is open, so if it is closed at that moment, the copy is
          deleted the next time you open it in the same browser.
        </p>
        <p>To delete everything at once, press “Remove all my details” in Create, under your details or in Review. Please do this when you are done on a shared computer.</p>
      </>
    ),
  },
  {
    id: "address",
    name: "What the web address shows",
    text: (
      <p>
        The address of a page can hold the template you chose, the step you are on, whether you came to choose or change a design, whether you look for one event or for several, and the words and
        filters you used to search the templates. It never holds a name, a date or a venue from Create. Please don’t type personal details in the search box.
      </p>
    ),
  },
  {
    id: "cookies",
    name: "Cookies and tracking",
    text: (
      <p>
        This website sets no cookies. It has no advertising, no visitor statistics and no tracking from other companies. Besides what you add in Create, your browser tab remembers one more thing: that
        you have already seen the opening on the homepage, so that it does not play twice.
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
      intro="What this website does with your information today. In short: what you type and the photos you add in Create never leave your device."
      parts={parts}
    />
  );
}
