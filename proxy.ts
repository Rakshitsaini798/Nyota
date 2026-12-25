import { type NextRequest, NextResponse } from "next/server";
import { occasions } from "./content/occasions";
import { templateOf } from "./content/templates";

/**
 * An address with a template or occasion that does not exist gets a real "404 not found",
 * so that Google drops it. The page itself decides too late: by then the answer has begun.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "templates" ? templateOf(slug) : section === "occasions" && occasions.some((o) => o.slug === slug);
  if (known) return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found", request.url));
}

export const config = { matcher: ["/templates/:slug", "/occasions/:slug", "/coming-soon/:path*"] };
