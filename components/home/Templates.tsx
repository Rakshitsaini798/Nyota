import Link from "next/link";
import { Reel } from "@/components/templates/Reel";
import { occasionOf } from "@/content/occasions";
import { featured } from "@/content/templates";

/** Three phone videos that stand on one line, the first one larger. */
export function Templates() {
  return (
    <section className="tpl" aria-labelledby="tpl-h">
      <h2 id="tpl-h" className="display" data-rise="">
        Featured <em>templates</em>
      </h2>
      <ul role="list">
        {featured.map((t) => (
          <li key={t.slug} data-plays="" data-rise="">
            <div className="tpl-frame">
              <Reel template={t} kind="card" />
            </div>
            {/* The link covers the whole card */}
            <h3 className="display">
              <Link href={`/templates/${t.slug}`}>{t.name}</Link>
            </h3>
            <p>{occasionOf(t.occasion).name}</p>
          </li>
        ))}
      </ul>
      <div className="tpl-more">
        <Link href="/templates" className="btn btn-line">
          View all templates
        </Link>
        {featured.some((t) => t.placeholder) && <p>These names are placeholders.</p>}
      </div>
    </section>
  );
}
