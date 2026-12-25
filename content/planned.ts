import { occasionPages } from "./occasions";
import { templates } from "./videos";

/** Pages that are linked to but not built yet. Delete a line here when its real page is added. */
export const planned: Record<string, string> = {
  templates: "Templates",
  create: "Create your video",
  "how-it-works": "How it works",
  faq: "FAQ",
  contact: "Contact",
  ...Object.fromEntries(occasionPages.map((o) => [`occasions/${o.slug}`, o.name])),
  ...Object.fromEntries(templates.map((t) => [`templates/${t.id}`, t.title])),
};
