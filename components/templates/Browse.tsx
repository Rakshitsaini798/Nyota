"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { isOver, useOver } from "@/components/useOver";
import { languageNames, languages, languageOf } from "@/content/languages";
import { allEvents } from "@/components/create/steps";
import { occasionOf, occasions, type OccasionSlug } from "@/content/occasions";
import { isSeveral, styles, type Template, templates } from "@/content/templates";
import { Gallery } from "./Gallery";

type Key = "occasion" | "language" | "style";
type Filter = { key: Key; name: string; any: string; options: [value: string, name: string][]; has: (t: Template, value: string) => boolean };

const filters: Filter[] = [
  { key: "occasion", name: "Occasion", any: "Any occasion", options: occasions.map((o) => [o.slug, o.name]), has: (t, v) => t.occasion === v },
  { key: "language", name: "Language", any: "Any language", options: languages.map((l) => [l.slug, l.name]), has: (t, v) => (t.languages as string[]).includes(v) },
  { key: "style", name: "Style", any: "Any style", options: styles.map((s) => [s.toLowerCase(), s]), has: (t, v) => t.style.toLowerCase() === v },
];

const words = (t: Template) => {
  // A design for several events is found with the name of any of them
  const events = (t.occasion === "all" ? [...occasions] : [occasionOf(t.occasion)]).flatMap((o) => [o.name, o.one, o.line]);
  return [t.name, ...events, languageNames(t.languages), ...t.languages.map((l) => languageOf(l).own), t.style].join(" ").toLowerCase();
};

/** The web address holds the filters, so the back button, a refresh and a shared link all bring them back. */
function go(changes: Partial<Record<Key | "q" | "events", string>>, how: "pushState" | "replaceState" = "pushState") {
  const params = new URLSearchParams(location.search);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const next = params.size ? `?${params}` : "";
  if (next === location.search) return;
  // The filters on phones are in a drawer, which has an entry in the history already
  if (isOver()) history.replaceState({ over: true }, "", next || location.pathname);
  else history[how](null, "", next || location.pathname);
}

const count = (n: number) => `${n} ${n === 1 ? "template" : "templates"}`;

/** The templates of one occasion (`only`), or all of them: the choice between one event and several, search and filters. */
export function Browse({ only }: { only?: OccasionSlug }) {
  const params = useSearchParams();
  return <List only={only} search={params.toString()} />;
}

/** `search` is the part of the address after "?". The page is made in advance without one. */
export function List({ only, search }: { only?: OccasionSlug; search: string }) {
  const [first] = useState(search);
  const box = useRef<HTMLInputElement>(null);
  const { dialog: drawer, open: openDrawer } = useOver();
  const typing = useRef(0);

  const params = new URLSearchParams(search);
  const several = !only && params.get("events") === "all";
  const all = templates.filter((t) => (only ? t.occasion === only : isSeveral(t) === several));
  const most = Math.max(...all.map((t) => t.events));
  const q = only ? "" : (params.get("q") ?? "").trim();
  const shown = filters.filter((f) => f.key !== "occasion" || !(only || several)).map((f) => ({ ...f, value: f.options.find(([v]) => v === params.get(f.key))?.[0] ?? "" }));
  const on = shown.filter((f) => f.value);
  const list = all.filter(
    (t) =>
      on.every((f) => f.has(t, f.value)) &&
      q
        .toLowerCase()
        .split(/\s+/)
        .every((w) => words(t).includes(w)),
  );
  const clearing = on.length ? "Clear filters" : "Clear search";
  const clear = () => {
    clearTimeout(typing.current);
    if (box.current) box.current.value = "";
    go({ q: "", occasion: "", language: "", style: "" });
  };

  // The search box follows the address, except while someone is typing in it
  useEffect(() => {
    if (box.current && box.current !== document.activeElement) box.current.value = q;
  }, [q]);
  useEffect(() => {
    const back = () => {
      if (box.current) box.current.value = new URLSearchParams(location.search).get("q") ?? "";
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  useLayoutEffect(() => {
    const el = drawer.current;
    return () => {
      clearTimeout(typing.current);
      el?.close();
    };
  }, [drawer]);

  const type = (value: string) => {
    clearTimeout(typing.current);
    typing.current = window.setTimeout(go, 160, { q: value.trim() }, "replaceState");
  };

  return (
    <>
      {!only && (
        <div className="events-choice">
          <div role="group" aria-label="How many events should the video show?">
            <button type="button" aria-pressed={!several} onClick={() => go({ events: "" })}>
              One event
            </button>
            <button type="button" aria-pressed={several} onClick={() => go({ events: "all", occasion: "" })}>
              All events in one video
            </button>
          </div>
          <p data-one={several ? undefined : ""}>{several ? `Up to ${most} events, each with its own scene. You add your names and photos once.` : "Each of these designs is made for one event."}</p>
        </div>
      )}
      <div className={`tools ${only ? "tools-few" : ""}`}>
        {!only && (
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              box.current?.blur();
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="8.6" cy="8.6" r="5.6" />
              <path d="M13 13L17.4 17.4" />
            </svg>
            <input
              ref={box}
              type="search"
              name="q"
              className="tools-input"
              defaultValue={q}
              placeholder="Search templates"
              aria-label="Search templates"
              autoComplete="off"
              enterKeyHint="search"
              onChange={(e) => type(e.target.value)}
            />
          </form>
        )}
        <div className="tools-selects">
          {shown.map((f) => (
            <select key={f.key} className="tools-input" aria-label={f.name} value={f.value} data-on={f.value ? "" : undefined} onChange={(e) => go({ [f.key]: e.target.value })}>
              <option value="">{f.any}</option>
              {f.options.map(([value, name]) => (
                <option key={value} value={value}>
                  {name}
                </option>
              ))}
            </select>
          ))}
        </div>
        {!only && (
          <button type="button" className="tools-input tools-open press" aria-haspopup="dialog" data-on={on.length ? "" : undefined} onClick={openDrawer}>
            Filters{on.length > 0 && ` (${on.length})`}
          </button>
        )}
      </div>

      <div className="found">
        {/* The status is inside the heading, so that it stays a heading too */}
        <h2>
          <span role="status">{list.length || !all.length ? count(list.length) : "No templates match"}</span>
        </h2>
        {(on.length > 0 || q) && list.length > 0 && (
          <button type="button" className="link" onClick={clear}>
            {clearing}
          </button>
        )}
        {list.some((t) => t.placeholder) && <p>These names are placeholders, and the videos are still to come.</p>}
      </div>

      {list.length ? (
        <Gallery
          list={list}
          // Only the first set comes up as the page is scrolled. After that, changes are at once
          rise={search === first}
          only={!!only}
          // With filters on, "Clear filters" is above the gallery already
          spare={!only}
          end={
            only ? (
              <Link href={allEvents} className="gallery-all display">
                <span>
                  More than one event? <em>Put them all in one video</em>
                </span>
              </Link>
            ) : (
              list.length < all.length && (
                <button type="button" className="gallery-all display" onClick={clear}>
                  <span>
                    See all <em>{all.length} templates</em>
                  </span>
                </button>
              )
            )
          }
        />
      ) : (
        <div className="none">
          <p>
            {q ? `Check the spelling of “${q}”, ${on.length ? "take a filter away, " : ""}or try an event such as “haldi”.` : "No template has all of these together yet. Take one away to see more."}
          </p>
          <ul role="list">
            {on.map((f) => (
              <li key={f.key}>
                <button type="button" className="chip press" onClick={() => go({ [f.key]: "" })}>
                  Remove {f.options.find(([v]) => v === f.value)![1]}
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="btn btn-line" onClick={clear}>
                {clearing}
              </button>
            </li>
          </ul>
        </div>
      )}

      {!only && (
        <dialog
          ref={drawer}
          className="drawer"
          aria-label="Filters"
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <div className="drawer-in">
            <div className="drawer-top">
              <p className="display">Filters</p>
              <button type="button" className="menu-button press" aria-label="Close the filters" onClick={() => drawer.current?.close()}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5L19 19M19 5L5 19" />
                </svg>
              </button>
            </div>
            <div className="drawer-groups">
              {shown.map((f) => (
                <div key={f.key} role="group" aria-label={f.name}>
                  <p>{f.name}</p>
                  <div className="chips">
                    {f.options.map(([value, name]) => (
                      <button key={value} type="button" className="chip press" aria-pressed={f.value === value} onClick={() => go({ [f.key]: f.value === value ? "" : value })}>
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer-end">
              <button type="button" className="link" disabled={!on.length} onClick={clear}>
                Clear filters
              </button>
              <button type="button" className="btn btn-big" onClick={() => drawer.current?.close()}>
                {list.length ? `Show ${count(list.length)}` : "No templates match"}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
