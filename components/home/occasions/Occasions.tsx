import { occasionPages } from "@/content/occasions";
import { Fold } from "./Fold";
import * as scenes from "./scenes";
import "./occasions.css";

/** One folding invitation with six leaves, each a doorway into one celebration. */
export function Occasions() {
  return (
    <section id="occasions" className="occ" aria-labelledby="occ-h">
      <h2 id="occ-h" className="display" data-rise="">
        What are you <em>celebrating?</em>
      </h2>
      <div className="fold" data-rise="">
        <Fold
          leaves={occasionPages.map((o) => {
            const Scene = scenes[o.name];
            return { ...o, scene: <Scene /> };
          })}
        />
      </div>
    </section>
  );
}
