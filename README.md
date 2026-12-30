<div align="center">

# About Atlas Autoware

Atlas Autoware is a student-run 501(c)(3) nonprofit in Fairfax, Virginia. We design, build and program 1/10-scale self-driving race cars.

## Donate?

See [atlasautoware.org/donate](https://atlasautoware.org/donate) or contact us at contact@atlasautoware.org.

---

**Built by Atlas Autoware students**

</div>

## Working on the site

The site is a [TanStack Start](https://tanstack.com/start) app (React 19, Vite, Tailwind CSS 4,
TypeScript). Pages live in `src/routes/`, shared components in `src/components/` (the home page's
sections in `src/components/home/`), and all styles and colours in `src/styles.css`. The comment at
the top of that file says what the design is and what it avoids.

```sh
npm install
npm run dev      # dev server; Vite prints the local URL
npm run build    # output in dist/
npm run lint     # eslint
npx tsc --noEmit # type check
```

A push to `main` publishes the site: Cloudflare Workers builds it in about four minutes.

## Lines that go out of date

- `src/lib/site.ts`: the president's name, the links, and `NOW`, the few sentences about what the car
  can do today. Change `NOW` when the lidar and camera go back on.
- `src/lib/season.ts`: this season's goal and how much has come in.
- `src/routes/join.tsx`: the club is full (December 2026). When it opens again, change this page and the
  matching lines in `src/components/home/Join.tsx`, `src/routes/team.tsx` and `src/routes/about.tsx`.
- `src/lib/team.ts`: the names on /team. Nobody goes up until they have said yes.
- `src/components/SponsorWall.tsx`: the sponsors. Put the logo as it came in `src/assets/sponsors/`,
  and a trimmed copy with no margin, about 500 px wide, in `src/assets/wall/`.

## Pictures of the car

Everything in `src/assets/car/` is a render of our own Blender model, apart from `real-photo-*`
(a phone photo, retouched), `close-up-*` (a frame of phone video) and `eyes-*` (phone video with the
lidar and camera drawn in). The pages say which is which: keep that when you change them. The lidar
and camera are placed roughly, from photos taken in September 2026.

`next-*` (the rebuild on /car-v2) comes from the design repo: `share/render_web.py` in
[AtlasAutoware/car1v2](https://github.com/AtlasAutoware/car1v2). Save its picture as `next-l.webp` (1400 px wide) and
`next-s.webp` (700 px).

Flat red in the pictures is transparent, so the page's own red (`#dc2626`) shows through.

## Link preview

`public/og.jpg` (1200×630) is what people see when they share a link. It is made from
`scripts/og.html`. Playwright is not a project dependency, so install it for the run without saving:

```sh
npm i --no-save playwright && npx playwright install chromium
node scripts/og.mjs
CHROMIUM_PATH=/path/to/chrome node scripts/og.mjs   # or use a Chromium you already have
```

## The "Spent so far" figures on /donate

They stand in `src/lib/finance.ts`, typed in from two Google Sheets in the club's Drive ("Atlas
Workspace (moved from Notion)" > "Databases (Sheets)"): "Transactions (spending dashboard)" and
"Balances". To bring them up to date:

1. In Transactions, take the rows with Direction `Out`, without the categories Donation and
   Cancelled order. Add up Amount for each Category and drop the minus sign.
   Take off refunds: rows with Direction `In` in those same categories.
2. Put the sums into `FINANCE`, largest first. "Training computer" is shown as "Parts for the
   training computer", "Payment fees" as "Payment processing fees", "Not yet categorized" as
   "Other". The page adds up the total itself.
3. Set `through` to the date of the newest of those rows, and the balance from the Balances row
   with "Show on website" on Yes.
