import Link from "next/link";
import { Play } from "@/components/art";
import { choosing } from "@/components/create/steps";
import { Envelope } from "./Envelope";

export function Closing() {
  return (
    <section className="end" aria-labelledby="end-h">
      <div className="end-words" data-rise="">
        <h2 id="end-h" className="display">
          Ready to make <em>yours?</em>
        </h2>
        <p>Pick a template, add your details and send the finished video to your guests.</p>
        <Link href={choosing.begin} className="btn-play">
          <Play />
          <span>Create your video</span>
        </Link>
      </div>
      <div className="end-envelope" data-rise="">
        <Envelope />
      </div>
    </section>
  );
}
