import Link from "next/link";
import { occasionPages } from "@/content/occasions";
import * as pictures from "./pictures";

/** Six occasions, all different sizes. The whole of each one is a link. */
export function Occasions() {
  return (
    <section id="occasions" className="occ" aria-labelledby="occ-h">
      <h2 id="occ-h" className="display">
        What are you <em>celebrating?</em>
      </h2>
      <ul>
        {occasionPages.map(({ slug, name }) => {
          const Picture = pictures[name];
          return (
            <li key={slug} className={`occ-${slug}`}>
              <Link href={`/occasions/${slug}`}>
                <span className="occ-art">
                  <Picture />
                </span>
                <span className="occ-name display">{name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
