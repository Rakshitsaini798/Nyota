import Link from "next/link";
import { Detail } from "@/components/Detail";
import { Legal, type Part } from "@/components/help/Legal";
import { meta } from "@/content/meta";

export const metadata = meta("/terms", "Terms of use", "The terms for using the Nyota website: what it does today, sample previews, your details, and orders.");

const parts: Part[] = [
  {
    id: "who-we-are",
    name: "Who we are",
    text: (
      <p>
        Nyota makes video invitations. The business behind it is <Detail of="business" />, in <Detail of="city" />.
      </p>
    ),
  },
  {
    id: "today",
    name: "What the website does today",
    text: (
      <p>
        You can look at templates, type the details of your celebration and see them on a sample invitation. You cannot place an order or pay. Using the website does not make you a customer, and costs
        nothing.
      </p>
    ),
  },
  {
    id: "previews",
    name: "Previews and placeholders",
    text: (
      <>
        <p>The preview in Create is a sample layout. It shows where your words go, but it is not the final video, and the finished design can look different.</p>
        <p>Templates marked “Placeholder” do not have their final name or video yet.</p>
      </>
    ),
  },
  {
    id: "your-details",
    name: "The details you type",
    text: <p>Please check the spelling, the date, the time and the address yourself, because your guests will rely on them. Only use names and details that you are allowed to share.</p>,
  },
  {
    id: "orders",
    name: "Orders and delivery",
    text: (
      <>
        <p>Ordering is not open yet. Before the first order can be placed, this part will explain how an order is made, what it costs and when the video arrives.</p>
        <dl>
          <div>
            <dt>Delivery time</dt>
            <dd>
              <Detail of="deliveryTime" />
            </dd>
          </div>
          <div>
            <dt>Free changes after delivery</dt>
            <dd>
              <Detail of="freeChanges" />
            </dd>
          </div>
        </dl>
        <p>
          What happens when something goes wrong is on the page about <Link href="/refunds">refunds and changes</Link>.
        </p>
      </>
    ),
  },
  {
    id: "law",
    name: "Law and disputes",
    text: (
      <p>
        <Detail of="law" />
      </p>
    ),
  },
  {
    id: "questions",
    name: "Questions about these terms",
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
          Terms <em>of use</em>
        </>
      }
      intro="What you can expect from this website, and what we ask of you."
      parts={parts}
    />
  );
}
