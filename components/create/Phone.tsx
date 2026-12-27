import type { ReactNode } from "react";

/** The one phone around the video and the sample invitation, so that customers see what their guests will hold. */
export const Phone = ({ children }: { children: ReactNode }) => (
  <div className="phone">
    <div className="phone-screen">{children}</div>
  </div>
);
