# mmhamiltonopening.com

Landing page for the MM Albion to MM Hamilton relocation.
Static HTML, CSS and one JS file. No build step, no framework, no dependencies.

## Editing content

Everything factual lives in `config.js`. Change a value there, commit, push, and
Vercel redeploys in about 30 seconds. You should not need to open `index.html`
to change a date, an address, a phone number or the enquiry email.

The countdown, the calendar download, the Maps link, the tap-to-call button and
the footer all read from that one file.

Anything marked `CONFIRM` in `config.js` is an assumption, not something that
has been verified.

## The facts currently on the page

| | |
|---|---|
| Opens | Monday 7 September, 5:30am |
| Address | 625 Kingsford Smith Drive, Hamilton QLD 4007 |
| Hours | 5:30am to 5pm |
| Phone | 07 3260 0700 (Albion's number, not yet confirmed as carrying over) |
| Enquiries | ryan.mawditt@mmem.com.au |
| Last day at Albion | Wednesday 2 September |
| No trade counter | Thursday 3 and Friday 4 September |
| Trade show | Friday 2 October |
| Delivery | Two hours to site, or $20 of fuel |
| Breakfast | 5:30am to 8am opening day, then every Monday |

## Adding social links

Put the URLs into `config.js` under `social`. Icons appear automatically for the
ones you fill in, both in the hero and in the footer. Leave one blank and it is
skipped. Leave all three blank and the whole row disappears.

## Images

All built from the shoot in `~/Desktop/mm-hamilton-assets`.

| File | Source |
|---|---|
| `hero.jpg` | IMG_2710, the painted building, wide |
| `hero-mobile.jpg` | same shot cropped portrait, used on phones |
| `og-image.jpg` | the signage render, cropped to 1200x630 |
| `vision-1.jpg` | interior render, counter and offices |
| `vision-2.jpg` | IMG_2694, roller door and apron |
| `vision-3.jpg` | interior render, racking aisle, shadows lifted |
| `vision-4.jpg` | frame from the painting film, MM jacket |
| `bbq.jpg` | frame from the painting film, apron and skyline |
| `preview-1` to `preview-6.jpg` | signage render, before paint, inside, after paint, counter render, entrance |
| `brand-band.jpg` | the FIRST STOP render, full bleed |
| `video/hero.mp4` | IMG_2719, 5.8s silent pan, 2MB |

Still missing: `logo-mm.svg` and `favicon.png`. The header falls back to an
orange "MM" wordmark until the real logo file lands. The one on the MM website
is a JPG with a white background, which will not work on the dark header.

## Local preview

```
npx serve .
```

## Deploy

Vercel, static, no build command and no output directory. `vercel.json` handles
clean URLs, caching and security headers.

Vercel Analytics is already wired in via the script tag at the bottom of
`index.html`. Turn Analytics on in the Vercel project and it starts reporting.
It sets no cookies, so no consent banner is required.

## Mobile

Roughly 90% of traffic is expected on phones, so the page is built mobile-first:

- fixed bottom action bar with account, call and directions
- all buttons at least 52px tall and full width
- the hero video never downloads on a phone
- tested at 320, 375 and 393px wide, plus landscape
