import type { ReactNode } from "react";
import Link from "next/link";
import { allEvents } from "@/components/create/steps";
import { type ChapterId, chapters } from "@/content/chapters";
import { eventFields, type Field, usual } from "@/content/fields";

const fields: Field<string>[] = [...usual, ...Object.values(eventFields).filter((f) => f.id !== "name")];
const list = (parts: string[]) =>
  [...new Set(parts)]
    .join(", ")
    .toLowerCase()
    .replace(/^./, (a) => a.toUpperCase());
/** What is asked in one chapter: what has to be filled in, or what is up to the customer. */
const asked = (group: ChapterId, optional: boolean) => list(fields.filter((f) => f.group === group && !!f.optional === optional).map((f) => f.part));

const names: Record<ChapterId, string> = { names: "The two of you", events: "Each event", note: "A personal note" };
/** What is not a field, but belongs in the list. */
const also: Partial<Record<ChapterId, ReactNode>> = {
  names: "Your own photos. A haldi can also be for one of you",
  events: (
    <>
      Several events, with a design{" "}
      <Link href={allEvents} className="text-link">
        made for all of them
      </Link>
    </>
  ),
};

/** What can be personalised, chapter by chapter. It is read from the fields of Create (content/fields.ts), so it always matches them. */
export const Guide = () => (
  <table className="guide" data-rise="">
    <thead>
      <tr>
        <th scope="col">Part</th>
        <th scope="col">You fill in</th>
        <th scope="col">If you like</th>
      </tr>
    </thead>
    <tbody>
      {chapters.map(({ id }) => {
        const needed = asked(id, false);
        return (
          <tr key={id}>
            <th scope="row" className="display">
              {names[id]}
            </th>
            <td data-empty={needed ? undefined : ""}>
              <small aria-hidden="true">You fill in</small>
              {needed || <span className="sr-only">Nothing</span>}
            </td>
            <td>
              <small aria-hidden="true">If you like</small>
              {asked(id, true)}
              {also[id] && <>. {also[id]}</>}.
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);
