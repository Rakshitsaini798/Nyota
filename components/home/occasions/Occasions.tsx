import Link from "next/link";
import { allEvents } from "@/components/create/steps";
import { occasions, soon } from "@/content/occasions";
import { Fold } from "./Fold";
import * as scenes from "./scenes";
import "./occasions.css";

/** One folding invitation: four leaves that are doorways into the four events, and a last one that is still partly closed. */
export function Occasions() {
  return (
    <section id="occasions" className="occ" aria-labelledby="occ-h">
      <h2 id="occ-h" className="display" data-rise="">
        What are you <em>celebrating?</em>
      </h2>
      <div className="fold" data-rise="">
        <Fold
          leaves={[
            ...occasions.map(({ slug, name, line }) => {
              const Scene = scenes[name];
              return { key: slug, href: `/occasions/${slug}`, name, line, scene: <Scene /> };
            }),
            { key: "soon", name: soon.name, line: soon.line, scene: <scenes.Soon /> },
          ]}
        />
      </div>
      <div className="occ-all" data-rise="">
        <p className="display">Celebrating more than one event?</p>
        <Link href={allEvents} className="btn">
          Put all events in one video
        </Link>
      </div>
    </section>
  );
}
