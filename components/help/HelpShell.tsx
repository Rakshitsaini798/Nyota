import type { ReactNode } from "react";
import { PageShell } from "../PageShell";
import "./help.css";

/** How it works, FAQ, Contact and the legal pages: calm, with a little more room at the sides. */
export const HelpShell = ({ children }: { children: ReactNode }) => <PageShell className="help">{children}</PageShell>;
