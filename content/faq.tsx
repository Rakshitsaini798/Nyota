import Link from "next/link";
import type { ReactNode } from "react";
import { Detail } from "@/components/Detail";
import { allEvents, choosing } from "@/components/create/steps";
import { languageNames, languages } from "./languages";
import { priceOf, templates } from "./templates";

/** `id` is the question's own address: /faq#preview. Please keep it once people have the link. */
type Question = { id: string; q: string; a: ReactNode };

/** The most events in one video, over all designs. */
const most = Math.max(...templates.map((t) => t.events));
const priced = templates.some(priceOf);

/** The questions, in their four groups. What depends on your own details is read from details.ts. */
export const faq: { name: string; questions: Question[] }[] = [
  {
    name: "Making your video",
    questions: [
      {
        id: "how-to-start",
        q: "How do I make an invitation video?",
        a: (
          <>
            Choose a design in <Link href={choosing.begin}>Templates</Link> and press “Use this template”. Then add your details, preview them on a sample invitation and review everything in one list.
            That is as far as you can go today: ordering is not open yet. <Link href="/how-it-works">See every step</Link>
          </>
        ),
      },
      {
        id: "several-events",
        q: "Can one video invite guests to several events?",
        a: (
          <>
            Yes. Choose a design made for <Link href={allEvents}>all events in one video</Link>. It has room for up to {most} events, such as the haldi, the engagement, the wedding and the reception,
            and each one gets its own scene. You add your names and photos only once.
          </>
        ),
      },
      {
        id: "preview",
        q: "Can I see my details before I order?",
        a: "Yes. While you type, your words appear on a sample invitation, with a scene for each event if you have several. It shows the layout and the language. It is not the final video.",
      },
      {
        id: "sharing",
        q: "How will my guests watch it?",
        a: "On their phones. Every video fills the screen of a phone held upright, and is ready for WhatsApp and Instagram.",
      },
    ],
  },
  {
    name: "Languages and details",
    questions: [
      {
        id: "languages",
        q: "Which languages can I use?",
        a: `${languageNames(languages.map((l) => l.slug)).replace(/, (?=\w+$)/, " and ")}. Not every template is made in all of them, so check the languages under its name.`,
      },
      {
        id: "translation",
        q: "Will you translate our names?",
        a: "No. Names, families and places stay exactly as you type them, in English or Devanagari letters. Only the fixed words, the date and the time change with the language.",
      },
      {
        id: "what-you-need",
        q: "What do I need to have ready?",
        a: (
          <>
            The names, and for each event the day and the venue. The start time, both families, a note and your own photos are there if you like.{" "}
            <Link href="/how-it-works#guide">See the whole list</Link>
          </>
        ),
      },
      {
        id: "my-details",
        q: "What happens to my details and photos?",
        a: (
          <>
            They stay on your device and are not sent to us. What you type is cleared when you close the tab. Photos are deleted after 24 hours, or as soon as you press “Remove all my details”.{" "}
            <Link href="/privacy">Read about your privacy</Link>
          </>
        ),
      },
    ],
  },
  {
    name: "Delivery and changes",
    questions: [
      { id: "delivery-time", q: "How long will my video take?", a: <Detail of="deliveryTime" /> },
      {
        id: "change-details",
        q: "Can I change my design or details?",
        a: "Yes, as often as you like while the tab is open. Press “Change design” above your details, or “Edit” next to a line. Everything you have filled in is kept. If the new design has no room for a photo, it is set aside and comes back with one that does.",
      },
      { id: "changes-after-delivery", q: "Can I ask for changes after I get my video?", a: <Detail of="freeChanges" /> },
    ],
  },
  {
    name: "Payment and refunds",
    questions: [
      {
        id: "price",
        q: "What does a video cost, and how do I pay?",
        a: priced
          ? "The price is on the template’s own page, and again when you review your details. You cannot pay on this website yet, because ordering is not open."
          : "There are no prices yet, and you cannot pay on this website, because ordering is not open. Once a template has a price, you will see it on the template’s own page.",
      },
      {
        id: "refund",
        q: "Can I get my money back?",
        a: (
          <>
            <Detail of="refundRule" /> <Link href="/refunds">Read about refunds</Link>
          </>
        ),
      },
    ],
  },
];
