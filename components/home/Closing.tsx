import Link from "next/link";
import { Play } from "@/components/art";

export function Closing() {
  return (
    <section className="end" aria-labelledby="end-h">
      <div data-rise="">
        <h2 id="end-h" className="display">
          Ready to make <em>yours?</em>
        </h2>
        <Link href="/create" className="btn-play">
          <Play />
          <span>Create your video</span>
        </Link>
      </div>
    </section>
  );
}
