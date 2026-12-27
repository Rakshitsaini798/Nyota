import { useEffect, useState } from "react";
import { draftNow, saveDraft } from "../draft";
import { forgetOldPhotos, goneOf } from "./store";

/** While Create is open: photos are deleted 24 hours after they were added, and frames whose photo is gone become empty again. */
export function useKeeping() {
  /** Frames were emptied this way, and the customer should know why. */
  const [lost, setLost] = useState(false);
  useEffect(() => {
    let here = true;
    const look = async () => {
      if (document.hidden) return;
      await forgetOldPhotos();
      const gone = await goneOf(draftNow().photos.flatMap((p) => p?.id ?? []));
      if (!here || !gone.length) return;
      saveDraft({ photos: draftNow().photos.map((p) => (p && gone.includes(p.id) ? null : p)) });
      setLost(true);
    };
    look();
    const again = setInterval(look, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", look);
    return () => {
      here = false;
      clearInterval(again);
      document.removeEventListener("visibilitychange", look);
    };
  }, []);
  return lost;
}
