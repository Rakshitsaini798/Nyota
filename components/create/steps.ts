import type { FieldId } from "@/content/fields";

export const steps = [
  { slug: "template", name: "Template" },
  { slug: "details", name: "Details" },
  { slug: "preview", name: "Preview" },
  { slug: "review", name: "Review" },
] as const;
export type Step = (typeof steps)[number]["slug"];

/** The address of a step. It holds the template and the step, and never anything the customer typed. */
export const addressOf = (template: string | undefined, step: Step) => {
  const params = new URLSearchParams();
  if (template) params.set("template", template);
  // A template in the address already means "details", so links to /create?template=... stay short
  if (template && step !== "details") params.set("step", step);
  return `/create${params.size ? `?${params}` : ""}`;
};

/** Opens a step, with a template, and with the field to go straight to after "Edit". */
export type Go = (step: Step, template?: string, field?: FieldId | "language") => void;
