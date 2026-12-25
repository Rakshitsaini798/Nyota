# Nyota website

Run it: `npm run dev`, then open http://localhost:3000

## Add or change a template

All templates are in `content/templates.ts`. One entry there appears in the gallery, on its occasion's page, on its own page and in Create.

1. Copy an entry and change its `slug` (the web address), `name`, `occasion`, `languages`, `style` and `shape`.
2. Put the video in `public/videos/` and set `video`, for example `video: "/videos/marigold-morning.mp4"`. Do the same for `poster` (a still image, optional) and `scenes`.
3. Set `price` in rupees. While it is `null`, no price is shown.
4. Delete `placeholder: true` once the name and video are final. The "Placeholder" notes on the site then disappear.

The three on the homepage are listed in `featured`, near the bottom of the same file. The first is the largest.
The homepage's own two videos are in `content/videos.ts`.

## Change what Create asks for

- `content/fields.ts`: the questions for each occasion, with their examples and character limits.
- `content/invitation.ts`: the fixed words on the preview card, in English, Hindi and Marathi.
- `content/occasions.ts`: the introduction on each occasion's page.

Create itself is in `components/create/`. It puts upright and wide videos in rows of equal height by itself (`arrange.ts`), whatever the number of templates. The space between them and the height of a row are at the top of that file. The page margins are at the top of `create.css`.

A template without a video shows a flat colour (`colours.ts`) and a small drawing for its occasion (`Drawing.tsx`).

What people type is kept in their browser tab only (`components/create/draft.ts`). That file is also the place to send it from, once ordering is connected.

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
