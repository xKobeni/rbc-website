# RBC website

This is the existing Royal Minimal redesign, split into HTML, CSS and JavaScript. The original crest is stored locally. No build or npm install is needed.

The site links to the [production PWA](https://rbc-app-companion.vercel.app/) independently of the Android download. Update the displayed versions in `index.html` when a release changes. Read the Android version and build number from the published APK and the browser version from **More → About** in the production web app.

## Where the APK lives

The signed APK is hosted on Vercel Blob (public store `rbc-apk`, id `store_l1wIGF5nz0zAllyR`), not served from this folder. All three download buttons point at the blob URL in `index.html`:

```
https://l1wigf5nz0zallyr.public.blob.vercel-storage.com/RBC.apk?download=1
```

Keep `downloads/RBC.apk` locally as the upload source. It is excluded from git and from Vercel deploys via `.gitignore` / `.vercelignore`, because GitHub rejects files over 100 MiB and the Vercel CLI upload limit is 100 MB. The APK itself is not committed. No GitHub release URL appears on the site.

### Uploading a new release

1. Replace `downloads/RBC.apk` with the tested, signed build.
2. From this folder, with the Vercel CLI logged in:

   ```
   npx vercel blob put downloads/RBC.apk --access public --pathname RBC.apk --content-type application/vnd.android.package-archive --force
   ```

   If the CLI complains that `VERCEL_OIDC_TOKEN` and `BLOB_STORE_ID` are mismatched, pass `--store store_l1wIGF5nz0zAllyR --rw-token <BLOB_READ_WRITE_TOKEN from .env.local>` instead.
3. Bump `?v=2` (then `?v=3`, …) on the three links in `index.html` so browsers and the CDN pick up the new file; blob URLs are cached for 30 days by default.
4. Confirm the blob URL answers `HEAD` with 200, `application/vnd.android.package-archive` and the expected byte size before publishing.

The page checks each distinct download URL once with a HEAD request when served over HTTP(S). The blob store sends `Access-Control-Allow-Origin: *`, so the check works cross-origin. If the check cannot run, the links stay usable. Use an HTTP preview to check download availability.

## Local preview

Open index.html directly for visual review, or run `python -m http.server 8080` in this folder and open http://localhost:8080. Stop the server with Ctrl+C.

## Web Analytics

Vercel Web Analytics is enabled for the `rbc-website` project and wired up with the plain-HTML snippet in the `<head>` of `index.html` — no npm package, because this site has no build step:

```html
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);}</script>
<script defer src="/_vercel/insights/script.js"></script>
```

View data at the Vercel dashboard → **Analytics** → `rbc-website`. Notes:

- Analytics was enabled in the dashboard *before* the snippet was added and deployed; the `/_vercel/insights/*` routes only exist after a deployment, so enabling it afterwards would require another deploy. If `script.js` ever 404s, re-check that Analytics is still enabled and redeploy.
- The HTML implementation has no route support: you get page views per visit, and in-page anchor links (`#features`, `#faq`) are not counted as separate pages.
- Tracking is cookieless and anonymous (Vercel discards the visitor hash after 24 hours), so no cookie banner is required. Ad blockers will hide some visits from the data.
- Do not remove the `window.va` bootstrap line: it queues calls made before `script.js` finishes loading.

## Deploy to Vercel

Recommended: keep this website as a separate folder/repository next to your Expo application, to avoid sending the APK and website with EAS builds. You can also put it under `website/` in the existing repo and select that as Vercel's Root Directory. Exclude the website folder from EAS uploads via your existing .easignore (or .gitignore if no .easignore exists; if creating .easignore, copy existing .gitignore rules first). Do not commit credentials or signing keys.

Import the website repository on Vercel (or deploy from this directory using `npx vercel --prod`). Framework Preset: Other. Root Directory: repository root for a separate website repo, or website for the shared repo. Override Build Command to blank; Install Command blank; Output Directory `.`. No npm dependencies or Expo build required. The site is plain HTML/CSS/JS and no longer serves the APK itself, so `vercel.json` needs no special headers. `.vercelignore` keeps `downloads/*.apk` out of the upload, keeping the deployment well under the Vercel Hobby 100 MB source limit. The APK is downloaded directly from Vercel Blob; see "Where the APK lives".

## Release verification

Open the published website, test the APK link, confirm the downloaded file size and SHA-256 match the signed build (the current build is 115,144,037 bytes, SHA-256 `9B5C08431B74E1DA3601AA398A8A0E7615462ADDA90E7AE63040BB05CA658D3C`), and test installation on Android. Update the site only with an owner-tested APK. The phone UI and calculator are illustrative examples, not actual financial records.
