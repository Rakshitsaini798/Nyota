"use client";

import { useEffect } from "react";

/** On every page: photos that were added in Create more than 24 hours ago are deleted from this device. */
export function Forget() {
  useEffect(() => {
    const look = async () => {
      // Most visitors have never added one, so nothing is opened or loaded for them
      const names = await indexedDB.databases?.();
      if (names && !names.some((d) => d.name === "nyota-photos")) return;
      (await import("./create/photos/store")).forgetOldPhotos();
    };
    const wait = setTimeout(() => look().catch(() => {}), 2500);
    return () => clearTimeout(wait);
  }, []);
  return null;
}
