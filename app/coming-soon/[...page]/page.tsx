import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/Notice";
import { planned } from "@/content/planned";

// Every one of these is a finished page made in advance, so there is no loading state to show
export const instant = false;

type Props = PageProps<"/coming-soon/[...page]">;

export const generateStaticParams = () => Object.keys(planned).map((path) => ({ page: path.split("/") }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = planned[(await params).page.join("/")];
  return name ? { title: `${name} | Nyota`, robots: { index: false } } : { title: "Page not found | Nyota" };
}

/** "Coming soon", for every page that is linked to but not built yet. next.config.ts sends their addresses here. */
export default async function Page({ params }: Props) {
  const path = (await params).page.join("/");
  const name = planned[path];
  if (!name) notFound();
  return (
    <Notice
      current={`/${path}`}
      title={
        <>
          {name}, <em>coming soon</em>
        </>
      }
    >
      We are still building this page.
    </Notice>
  );
}
