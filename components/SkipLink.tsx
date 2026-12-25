"use client";

/** Next keeps the last few pages in the document, hidden, so "#main" alone could find the wrong one. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="skip-link btn"
      onClick={(e) => {
        const main = [...document.querySelectorAll<HTMLElement>("main")].find((el) => el.offsetParent !== null || el.getClientRects().length > 0);
        if (!main) return;
        e.preventDefault();
        main.focus();
        main.scrollIntoView();
      }}
    >
      Skip to content
    </a>
  );
}
