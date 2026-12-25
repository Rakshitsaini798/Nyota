import type { Metadata } from "next";
import { Notice } from "@/components/Notice";

export const metadata: Metadata = { title: "Page not found | Nyota" };

export default function NotFound() {
  return (
    <Notice
      title={
        <>
          This page <em>does not exist</em>
        </>
      }
    >
      The address may be old or mistyped.
    </Notice>
  );
}
