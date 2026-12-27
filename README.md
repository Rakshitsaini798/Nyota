# Nyota website

Run it: `npm run dev`, then open http://localhost:3000

## Add or change a template

All templates are in `content/templates.ts`. One entry there appears in the gallery, on its occasion's page, on its own page and in Create.

1. Copy an entry and change its `slug` (the web address), `name`, `occasion`, `languages` and `style`. For a design that shows several events, set `occasion: "all"`.
   `events` is the most events the design can show: `ONE` or `SEVERAL`, set at the top of the same file. **To confirm:** 1 and 4 are placeholders.
2. Every video is upright, for phones: 1080 x 1920 pixels. Put it in `public/videos/` and set `video`, for example `video: "/videos/marigold-morning.mp4"`. Do the same for `poster` (a still image, optional) and `scenes`.
3. Set `price` in rupees. While it is `null`, no price is shown.
4. Delete `placeholder: true` once the name and video are final. The "Placeholder" notes on the site then disappear.

The three on the homepage are listed in `featured`, near the bottom of the same file. The first is the largest.

The galleries (Templates and the occasion pages) are in `components/templates/`, and their columns and spaces are under "gallery" in `components/pages.css`. A template without a video shows a flat colour (`colours.ts`) and a small drawing for its occasion (`Drawing.tsx`). "One event" and "All events in one video" are two views of the Templates page: `/templates` and `/templates?events=all`.
The homepage's own two videos are in `content/videos.ts`.

## Change what Create asks for

- `content/fields.ts`: the questions that are asked once (names, families, note), and the ones that are asked for each event, with their examples and character limits.
- `content/events.ts`: the four events with their names in English, Hindi and Marathi, and the suggestions for an event with its own name. Set `hi` and `mr` to `true` in `eventNamesChecked` once a native reader has checked them.
- `content/invitation.ts`: the fixed words on the preview card, in English, Hindi and Marathi.
- `content/occasions.ts`: the introduction on each occasion's page.

Create itself is in `components/create/`. It has three steps: Details, Preview and Review. The design is chosen before them, on the Templates page. `steps.ts` holds the steps and every address that leads to Create or to the choice of a design, and `Top.tsx` in `components/templates/` the headings people see there. The page margins and the phone frame are in `create.css`.

What people type is kept in their browser tab only (`components/create/draft.ts`). That file is also the place to send it from, once ordering is connected.

## Change the Details step, the names and the photos

- `content/chapters.ts`: the chapters, with their titles and friendly lines.
- `content/fields.ts`: the questions in them.
- `content/notes.ts`: the three suggested notes for each occasion and language. Set `hi` and `mr` to `true` in `notesChecked` once a native reader has checked them, and the yellow mark goes away.
- `components/create/portraits/`: the first chapter, where names and photos are one scene. `Couple.tsx` is for two people, or for one (a haldi can be for one of them), `Portrait.tsx` is one frame with its editor, and `portraits.css` is how it all looks.
- `content/templates.ts`, `photos`: how a template uses the customer's photos. `["each", "one"]` starts with two portraits and offers one photo together, `["one"]` is one photo, and `[]` is a design with names only. **To confirm:** the settings are examples for now.
- `components/create/photos/`: the shape of each frame (`frames.ts`), the figures in the empty ones (`figures.tsx`), reading a photo (`read.ts`, and `heic.ts` for iPhone photos), finding the face in it (`face.ts`), and keeping it on the device for 24 hours (`store.ts`). Photos are never uploaded.
- `components/create/events/`: the second chapter, "Your events": the four pictures to choose from (`Tiles.tsx`), and a card for each event (`EventCard.tsx`). `events.css` is how it looks.
- `components/create/story/`: the preview when there are several events: the opening, a scene for each event, and the closing. Its pictures are in `public/event-scenes/`, cut from the homepage artwork.
- `components/create/details.css`: how the other chapters look.

The events are kept as a list, in the order in which they are held. Each has `id`, `type` (haldi, engagement, wedding, reception or other), `name` (only for its own name), `date` (2027-02-18), `time` (18:30, or empty), `venue` and `city`. The type `Event` in `content/events.ts` is what a video system will read later.

## The occasions

`content/occasions.ts` holds the four occasions, the "Coming soon" wording (`soon`), and the old addresses that now lead to `/occasions` (`gone`, used in `next.config.ts`). The scenes of the folding invitation are in `components/home/occasions/scenes.tsx`. The earlier occasions are saved in git, for example in commit 2ae2caa.

## Change how the hero moves

- `components/hero/hero.css`, from "The hero's movement" down: the opening, and the quiet movement after it. Each part has one line with its time, and its distance is in the `@keyframes` below.
- `components/hero/HeroLife.tsx`: shows the opening once per visit, pauses everything when the hero is out of sight, stops the floating once a real video plays, and tilts the artwork towards the mouse (`PAPER` and `FILM` at the top).

To see the opening again, open the site in a new browser tab.

## Change the sample couple

The names, date and venue shown on the homepage are in `content/sample.ts`.

## Change the logo

Put the image in `public/brand/` and set `logo` in `content/brand.ts`.
The tab icon (`app/icon.svg`, and `app/favicon.ico` for older browsers), the iPhone home screen icon (`app/apple-icon.png`) and the share image (`app/opengraph-image.png`) are separate files.

## Your own details

`content/details.ts` holds the WhatsApp number, email, support hours, delivery time, free changes, refund rule, business name and city. Change one there and every page follows. While one is `null`, the pages show [TO CONFIRM] in its place, and no button.

The message that is already written when a WhatsApp chat opens is `firstMessage`, in the same file.

## Change the supporting pages

- `content/faq.tsx`: the questions and answers. The `id` of a question is its own address, for example `/faq#preview`, so keep it once people have the link.
- `app/how-it-works/page.tsx`: the steps. The sample details and the table of what can be personalised are read from `content/fields.ts`, so they always match Create.
- `app/terms`, `app/privacy` and `app/refunds`: the drafts. They show "Draft, needs review before launch" until `legalReviewed` in `content/details.ts` is `true`.
- `app/privacy/page.tsx` describes what the code does today. When something new is stored or sent, change that page first. The files to check are listed at its top.
- `app/not-found.tsx`: the page for every wrong address.
- `components/help/help.css`: how these pages look.

## What Google may show

`content/ready.ts` decides it. Placeholder templates, drafts and pages with missing details ask Google to leave them out, and join `/sitemap.xml` by themselves once they are finished.

## Put it online

Any host that runs Next.js works. It needs Node.js 20.9 or newer.

- Install: `npm ci`
- Build: `npm run build`
- Start: `npm start` (a host made for Next.js, such as Vercel, does this by itself)
- One setting (environment variable): `SITE_URL`, the live address, for example `https://www.example.com`. Build again after changing it.

There are no passwords or keys to set.

## Before launch

- Set `SITE_URL` to the live address where the website is hosted. The sitemap and the link previews use it.
- `content/details.ts`: fill in every line, and have the legal pages reviewed.
- `content/invitation.ts`: have a Hindi and a Marathi reader check the fixed words.

## Open the site on a phone

With `npm run dev` running and the phone on the same Wi-Fi, open `http://` followed by this computer's address and `:3000`. `npm run dev` prints the address as "Network".

## Change the navbar

- `components/header/pages.ts`: the options in the menu.
- `components/header/Header.tsx`: what the navbar shows on each page: the quiet link, the full button, "Use this template", or the steps of Create.
- `components/header/OwnButton.tsx`: goes around a page's own main button. The navbar shows its full button once that one is out of view.
- `components/header/useGlide.ts`: the sliding highlight. `TIME` at the top is how long it takes.
- `public/occasion-crops/`: the picture beside each name in the Occasions menu, cut from the homepage artwork.
