# Nyota website

Run it: `npm run dev`, then open http://localhost:3000

## Add a video

1. Put the file in `public/videos/`.
2. In `content/videos.ts`, set that entry's `src`, for example `src: "/videos/hero.mp4"`.

`poster` (a still image) is optional. Change `ratio` if the video is `"16:9"` or `"9:16"`.
Add an entry to `templates` to add a template, and delete `placeholder: true` once its name is final.

The three on the homepage are the ids in `featured`, at the bottom of the same file. The first is the largest.

## Change the sample couple

The names, date and venue shown on the homepage are in `content/sample.ts`.

## Change the logo

Put the image in `public/brand/` and set `logo` in `content/brand.ts`.
The tab icon (`app/icon.svg`) and share image (`app/opengraph-image.png`) are separate files.

## Before launch

- `content/brand.ts`: set `siteUrl` to the live address.
- `content/planned.ts` lists the pages that still say "Coming soon". Delete a line once its real page exists.
