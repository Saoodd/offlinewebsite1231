# Offline — coming soon

The coming soon website for Offline. Built with Next.js 15 (App Router) and Tailwind CSS 4.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it online with Vercel

1. Upload this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository. Vercel detects Next.js by itself; keep the default settings.
3. Once you connect a domain, add an **Environment Variable** `NEXT_PUBLIC_SITE_URL` with it, for example `https://offline.ae`.
4. Press **Deploy**.

## Vendor sign ups

The **Vendor sign up** button opens `/vendors`. Each entry is saved as a new row in the Google Sheet "Offline - Vendor Sign Ups" (Drive: Offline > Website > Forms).

To switch it on once:

1. Open the sheet, then **Extensions → Apps Script**.
2. Replace what's there with `google-apps-script/Code.gs` from this repo, and save.
3. **Deploy → New deployment →** type **Web app**, Execute as **Me**, Who has access **Anyone** → **Deploy**, then allow access.
4. Copy the web app URL into `vendorSheetUrl` in `lib/site.ts`, or add it in Vercel as the environment variable `VENDOR_SHEET_URL` and redeploy.

Until then the form says sign ups open soon.

## Where things are

- `lib/site.ts` — all the words on the page, the Instagram link and the site address.
- `components/Offline.tsx` — the home page; `components/Logo.tsx` — the logo plate, built in type.
- `app/vendors/page.tsx`, `components/VendorForm.tsx`, `app/api/vendor-signup/route.ts` — the vendor sign up page, form and the part that sends entries to the sheet.
- `components/ThemeToggle.tsx` — the light and dark mode switch.
- `app/globals.css` — colours (navy `#1D2B4F`, sand `#EFE9DF`), type and the fade-in.
- `app/icon.png`, `app/favicon.ico`, `app/apple-icon.png`, `app/opengraph-image.png` — favicon, phone icon and link preview image, made from the Offline logo files.

Light and dark mode follow the visitor's device until they press the switch; their choice is remembered. The only movement is a soft fade-in on load, which turns off for visitors who ask their device for less motion.
