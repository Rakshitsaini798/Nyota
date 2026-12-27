import { useSyncExternalStore } from "react";

/** True for the page as it is sent. A script in it runs before anything is shown, and does nothing in a page that is opened by a link on the website. */
export const useSent = () =>
  useSyncExternalStore(
    () => () => {},
    () => false,
    () => true,
  );
