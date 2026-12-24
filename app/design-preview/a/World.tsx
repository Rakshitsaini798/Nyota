import type { ReactNode } from "react";
import { Live } from "../Live";
import { Header, line, Name } from "../shared";
import { Story } from "../Story";
import { Film } from "./Film";
import { Flipbook } from "./Flipbook";
import { Defs } from "./flowers";
import { Reels } from "./Reels";
import { Anniversaries, Birthdays, Engagements, Housewarmings, Parties, Weddings } from "./takes";

const Occ = ({ slug, name, children, cut }: { slug: string; name: string; children: ReactNode; cut: string }) => (
  <li className={`a-occ a-${slug}`} data-open={cut}>
    <Live scene={`a-${slug}`} href={`/occasions/${slug}`}>
      {children}
      <Name line={line[slug]}>{name}</Name>
    </Live>
  </li>
);

export function WorldA() {
  return (
    <Story world="a">
      <Defs />
      <Header />
      <Film />
      <section className="a-takes">
        <div className="a-ask">
          <h2 className="display">
            Which film <em>is yours?</em>
          </h2>
          <p>
            <span className="a-point">Point at one and it starts to play.</span>
            <span className="a-reach">Each one plays as you reach it.</span>
          </p>
        </div>
        <ul>
          <Occ slug="weddings" name="Weddings" cut="wipe">
            <Weddings />
          </Occ>
          <Occ slug="engagements" name="Engagements" cut="iris">
            <Engagements />
          </Occ>
          <Occ slug="birthdays" name="Birthdays" cut="screen">
            <Birthdays />
          </Occ>
          <Occ slug="parties" name="Parties" cut="letterbox">
            <Parties />
          </Occ>
          <Occ slug="housewarmings" name="Housewarmings" cut="doors">
            <Housewarmings />
          </Occ>
          <Occ slug="anniversaries" name="Anniversaries" cut="reel">
            <Anniversaries />
          </Occ>
        </ul>
      </section>
      <Reels />
      <Flipbook />
    </Story>
  );
}
