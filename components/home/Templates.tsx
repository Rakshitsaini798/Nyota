import Link from "next/link";
import { VideoSlot } from "@/components/VideoSlot";
import { occasionOf } from "@/content/occasions";
import { featured, videoOf } from "@/content/templates";

export function Templates() {
  return (
    <section className="tpl" aria-labelledby="tpl-h">
      <h2 id="tpl-h" className="display" data-rise="">
        Featured <em>templates</em>
      </h2>
      <ul role="list">
        {featured.map((t) => (
          <li key={t.slug} data-rise="">
            <div className="tpl-frame">
              <VideoSlot video={videoOf(t)} label="Template video" />
            </div>
            {/* The link covers the whole card, so the video keeps its own pause button */}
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
