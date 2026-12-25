import Link from "next/link";
import { VideoSlot } from "@/components/VideoSlot";
import { featured } from "@/content/videos";

export function Templates() {
  return (
    <section className="tpl" aria-labelledby="tpl-h">
      <h2 id="tpl-h" className="display" data-rise="">
        Featured <em>templates</em>
      </h2>
      <ul role="list">
        {featured.map((t) => (
          <li key={t.id} data-rise="">
            <div className="tpl-frame">
              <VideoSlot video={t} label="Template video" />
            </div>
            {/* The link covers the whole card, so the video keeps its own pause button */}
            <h3 className="display">
              <Link href={`/templates/${t.id}`}>{t.title}</Link>
            </h3>
            <p>{t.occasion}</p>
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
