import Link from "next/link";
import { type Field, fieldsFor, partsOf } from "@/content/fields";
import { occasions } from "@/content/occasions";

const all = occasions.map((o) => fieldsFor[o.slug] as Field[]);
/** Asked for in the same words on every occasion, so it is said once. */
const shared = partsOf(all[0]).filter((part) => all.every((fields) => partsOf(fields).includes(part)));

const list = (parts: string[]) =>
  parts
    .join(", ")
    .toLowerCase()
    .replace(/^./, (a) => a.toUpperCase());

const row = (fields: Field[], keep: (part: string) => boolean) => {
  const needed = partsOf(fields, "needed").filter(keep);
  return { needed: list(needed), extra: list(partsOf(fields).filter((part) => keep(part) && !needed.includes(part))) };
};

const rows = [
  { name: "Every occasion", href: "", ...row(all[0], (part) => shared.includes(part)) },
  ...occasions.map((o, i) => ({ name: o.name as string, href: `/occasions/${o.slug}`, ...row(all[i], (part) => !shared.includes(part)) })),
];

/** What can be personalised for each occasion. It is read from the fields of Create (content/fields.ts), so it always matches them. */
export const Guide = () => (
  <table className="guide" data-rise="">
    <thead>
      <tr>
        <th scope="col">Occasion</th>
        <th scope="col">You fill in</th>
        <th scope="col">If you like</th>
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.name}>
          <th scope="row" className="display">
            {r.href ? <Link href={r.href}>{r.name}</Link> : r.name}
          </th>
          <td>
            <small aria-hidden="true">You fill in</small>
            {r.needed}
          </td>
          <td data-empty={r.extra ? undefined : ""}>
            <small aria-hidden="true">If you like</small>
            {r.extra || <span className="sr-only">Nothing more</span>}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
