import { details } from "@/content/details";

export const ToConfirm = () => <mark className="tbc">[TO CONFIRM]</mark>;

/** One of your details from content/details.ts, or [TO CONFIRM] while it is missing. */
export const Detail = ({ of }: { of: Exclude<keyof typeof details, "legalReviewed"> }) => details[of] ?? <ToConfirm />;
