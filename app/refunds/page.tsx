import Link from "next/link";
import { Detail } from "@/components/Detail";
import { Legal, type Part } from "@/components/help/Legal";
import { meta } from "@/content/meta";

export const metadata = meta("/refunds", "Refunds and changes", "Refunds and changes for Nyota invitation videos. Ordering is not open yet, so nothing can be paid for on this website today.");

const parts: Part[] = [
  {
    id: "today",
    name: "Nothing to pay today",
    text: <p>Ordering is not open yet. You cannot pay for anything on this website, so there is nothing to refund. The rules below are for when ordering opens.</p>,
  },
  {
    id: "refunds",
    name: "When you get your money back",
    text: (
      <p>
        <Detail of="refundRule" />
      </p>
    ),
  },
  {
    id: "changes",
    name: "Changes after delivery",
    text: (
      <p>
        <Detail of="freeChanges" />
      </p>
    ),
  },
  {
    id: "check",
    name: "Before you order",
    text: <p>Most mistakes are easiest to put right before a video is made. Preview and Review in Create let you read every name, the date, the time and the address once more.</p>,
  },
  {
    id: "ask",
    name: "How to ask",
    text: (
      <p>
        Write to us through the <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function Page() {
  return (
    <Legal
      title={
        <>
          Refunds <em>and changes</em>
        </>
      }
      intro="What happens if you are not happy with your video, or need something changed."
      parts={parts}
    />
  );
}
