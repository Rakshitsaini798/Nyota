import Link from "next/link";
import { Play } from "@/components/art";
import { choosing } from "@/components/create/steps";
import { hindi, marathi } from "@/components/deva";
import { Guide } from "@/components/help/Guide";
import { HelpShell } from "@/components/help/HelpShell";
import { Trail } from "@/components/help/Trail";
import { usual } from "@/content/fields";
import { and } from "@/content/invitation";
import { languages } from "@/content/languages";
import { meta } from "@/content/meta";

export const metadata = meta(
  "/how-it-works",
  "How it works, from template to finished invitation",
  "Choose a template, add your details, preview them on a sample invitation and review everything. See what you can personalise, for one event or for several in one video.",
);

const steps = [
  ["Choose a template", "Look through the designs for your event, or the ones that show all of your events in one video. Then press “Use this template” on your favourite."],
  ["Add your details", "Add the names and photos once, and then the day and the venue of each event. You can change the design later, and everything stays."],
  ["Preview", "See your words on a sample invitation. Several events become a short story, with a scene for each. It shows the layout, not the final video."],
  ["Review", "Check everything in one list. “Edit” takes you straight to the line you want to change."],
] as const;

const [first, second] = usual;

export default function Page() {
  return (
    <HelpShell>
      <section className="band band-top band-end split">
        <div className="top">
          <h1 className="display">
            How an invitation <em>becomes a video</em>
          </h1>
          <p>You type your details once, and check them twice. This is the whole way, step by step.</p>
        </div>
        <ol role="list" className="way">
          {steps.map(([name, line], i) => (
            <li key={name}>
              <b aria-hidden="true">{i + 1}</b>
              <h2 className="display">{name}</h2>
              <p>{line}</p>
            </li>
          ))}
          <li data-later="">
            <b aria-hidden="true">{steps.length + 1}</b>
            <h2 className="display">Receive and share</h2>
            <p className="tag">Not open yet</p>
            <p>Ordering is still being built. The finished video is made for phones, ready for WhatsApp and Instagram.</p>
          </li>
        </ol>
      </section>

      <section className="band band-blush" aria-labelledby="trail">
        <Trail>
          <div className="lead-in">
            <h2 id="trail" className="display">
              From the form <em>to the invitation</em>
            </h2>
            <p>Every answer has its own place on the invitation. The day of the week is added for you.</p>
            <p className="tag">Sample details</p>
          </div>
        </Trail>
        <p className="trail-note">Sample layout, not your final video</p>
      </section>

      <section className="band guide-band" aria-labelledby="guide">
        <div className="lead-in" data-rise="">
          <h2 id="guide" className="display">
            What you <em>can personalise</em>
          </h2>
          <p>Create asks only for what your guests need to know.</p>
        </div>
        <Guide />
      </section>

      <section className="band tongue-band" aria-labelledby="tongues">
        <div className="lead-in" data-rise="">
          <h2 id="tongues" className="display">
            In <em>three languages</em>
          </h2>
          <p>Each template says which ones it is made in. Your names stay exactly as you type them, so write them the way your family does.</p>
        </div>
        <ul role="list" className="tongue-list">
          {languages.map(({ code, name }) => (
            <li key={code} data-rise="">
              <p lang={code} className={code === "mr" ? marathi.variable : hindi.variable}>
                {first.example![code]} <i>{and[code]}</i> {second.example![code]}
              </p>
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band-end last" aria-labelledby="last">
        <div data-rise="">
          <h2 id="last" className="display">
            Try it with <em>your own names</em>
          </h2>
          <p>You can choose, fill in, preview and review today.</p>
          <Link href={choosing.begin} className="btn-play">
            <Play />
            <span>Create your video</span>
          </Link>
        </div>
      </section>
    </HelpShell>
  );
}
