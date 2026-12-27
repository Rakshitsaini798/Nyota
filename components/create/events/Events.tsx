"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { eventBegun, type Event } from "@/content/events";
import type { Language } from "@/content/languages";
import type { Template } from "@/content/templates";
import type { Aim } from "../chapters/useUnfold";
import { addEvent, type chosenOf, type Draft, draftNow, problemsOf, removeEvent, saveDraft, sortEvents } from "../draft";
import { useGlide } from "../photos/useGlide";
import { EventCard } from "./EventCard";
import { Fits } from "./Fits";
import { Question } from "./Question";
import { Tiles } from "./Tiles";
import { useCards } from "./useCards";
import type { Cards } from "./useEvents";

type Props = {
  template: Template;
  draft: Draft;
  language: Language;
  tried: boolean;
  /** The chapter is open. */
  shown: boolean;
  cards: Cards;
  aim: RefObject<Aim>;
  next: { label: string; go: () => void };
};

/** How long a card takes to fold. The list is put in order after that, so that only one thing moves at a time. */
const FOLD = 320;

/** "Your events": first which ones, then a card for each, in the order in which they are held. */
export function Events({ template, draft, language, tried, shown, cards, aim: aimRef, next }: Props) {
  const { events } = draft;
  const { open } = cards;
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  /** The event that may be taken out, and where that was asked. */
  const [asking, setAsking] = useState<{ id: string; at: "tile" | "card" } | null>(null);
  const over = events.length > template.events;

  const order = events.map((e) => e.id).join(" ");
  useGlide(list, order);
  useCards(list, shown ? (open?.id ?? "") : null, aimRef);
  // Whatever closes a card, the chapter included, puts the events in order
  const at = shown ? open?.id : undefined;
  useEffect(() => {
    const rest = setTimeout(sortEvents, FOLD);
    return () => clearTimeout(rest);
  }, [at]);

  const focus = (what: string) => requestAnimationFrame(() => box.current?.querySelector<HTMLElement>(what)?.focus({ preventScroll: true }));
  const takeOut = (e: Event) => {
    const i = events.indexOf(e);
    const from = asking?.at;
    setAsking(null);
    removeEvent(e.id);
    // The focus stays near: on the event that has taken its place, or on the tiles
    if (from !== "tile") focus(events.length > 1 ? `li:nth-child(${Math.min(i + 1, events.length - 1)}) .event-head .text-link` : ".tile");
  };
  const wish = (e: Event, at: "tile" | "card") => (eventBegun(e) ? setAsking({ id: e.id, at }) : takeOut(e));

  const tap = ({ type, event }: ReturnType<typeof chosenOf>[number]) => {
    if (event) return wish(event, "tile");
    setAsking(null);
    addEvent(type);
    // A card that has been started stays open. Otherwise the first new one is, so choosing four in a row does not open one after the other
    if (!open || !eventBegun(open)) saveDraft({ card: draftNow().events.find((e) => !eventBegun(e))?.id ?? "" });
  };
  const addOwn = () => {
    const id = addEvent("other");
    aimRef.current = { field: '[name="name"]' };
    saveDraft({ card: id });
  };

  const asked = asking?.at === "tile" ? events.find((e) => e.id === asking.id) : undefined;
  return (
    <div ref={box} className="events">
      <Tiles draft={draft} language={language} onTap={tap} />
      {asked && (
        <Question
          event={asked}
          onYes={() => takeOut(asked)}
          onNo={() => {
            setAsking(null);
            focus(`.tile[data-type="${asked.type}"]`);
          }}
        />
      )}
      {over ? (
        <Fits key={events.length} template={template} count={events.length} />
      ) : (
        <p className="events-room" data-tried={tried && !events.length ? "" : undefined}>
          {tried && !events.length
            ? "Please choose at least one event."
            : template.events === 1
              ? `${template.name} is made for one event. Choose more, and we will show you designs that fit them all.`
              : events.length === 1
                ? "You can add more events to the same video."
                : `${template.name} has room for up to ${template.events} events in one video.`}
        </p>
      )}
      <ol ref={list} className="agenda" role="list" data-empty={events.length ? undefined : ""}>
        {events.map((e) => (
          <li key={e.id} data-done={problemsOf(e).length ? undefined : ""}>
            <EventCard
              event={e}
              {...{ events, language, tried, next }}
              on={e === open}
              asking={asking?.at === "card" && asking.id === e.id}
              onOpen={() => {
                setAsking(null);
                aimRef.current = { next: true };
                cards.turnTo(e.id);
              }}
              onFold={() => cards.turnTo(null)}
              onRemove={() => (asking?.at === "card" && asking.id === e.id ? takeOut(e) : wish(e, "card"))}
              onKeep={() => {
                setAsking(null);
                focus(`[data-event="${e.id}"] .event-out`);
              }}
            />
          </li>
        ))}
        <li className="agenda-more" data-glide="more">
          <button type="button" className="press" onClick={addOwn}>
            <strong>Add another event</strong>
            <span>With its own name, such as Mehendi or Sangeet</span>
          </button>
        </li>
      </ol>
      {!open && draftNow().events.length > 0 && (
        <button type="button" className="btn chapter-next" onClick={next.go}>
          {next.label}
        </button>
      )}
    </div>
  );
}
