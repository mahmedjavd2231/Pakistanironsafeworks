# Admin Guide — how to manage your website (no code)

Your admin panel is at **https://pakistanironsafeworks.com/studio**
Sign in with the Google account (or email) that was invited to the Sanity project.

> Tip: it works on a phone browser too.

---

## 1. Add a product
1. Open **/studio** → click **Product** → click the **+** (Create new).
2. **Main** tab: type the product name (English, and Urdu if you can), click **Generate** next to "Web address part", choose a **Category**, write the one-line description.
3. **Details** tab: full description, key features (one per line), tick the tags, add specifications (only facts you are sure about).
4. **Photos** tab: click **Upload** (or drag photos in). The first photo is the main one. Drag to change the order. Add a short description for each photo.
5. **Settings** tab: tick "Show on the home page" if you want it on the home page. Change the price text if you want to show a price.
6. Click **Publish** (bottom right). The product appears on the website within about a minute.

## 2. Change a product's photo
Open the product → **Photos** tab → click the old photo → **Remove**, then upload the new one → **Publish**.

## 3. Hide or delete a product
- **Hide it** (keeps it for later): open the product → **Settings** tab → Visibility = **Hidden** → **Publish**.
- **Delete it**: open the product → click the **⋯** menu → **Delete**.

## 4. Gallery photos
**Gallery photo** → **+** → upload the photo, add a title, choose the group (Showroom / Workshop / ...) → **Publish**.

## 5. Categories
**Category** lets you change names, the short introduction and the category photo. Do not change the "web address part" after the site is live.

## 6. Change the website's colours, fonts and logo (Designer)
Open **/studio** → **Designer (colours, fonts & brand kit)**. There are two tabs at the top: **Edit** and **Live preview**. On a computer, open both side by side (the split icon next to the tabs) and the preview updates as you type.

- **Light or dark** (top of the Colours tab): *Light*, *Dark*, or *Auto* (each visitor sees light or dark depending on their own phone/computer setting). In dark mode the page background, cards and text change; the top bar, main picture area and footer are dark in both. The Live preview shows dark mode too (with *Auto* you can switch Light/Dark there).
- **Colours as CSV**: every preset is shown as one line of colour codes, for example `#01411C, #F8FAF7, #C8963E, #B3261E, #178244`. Click **Use this preset**, or **Copy** to keep the codes. To use your own colours, paste 5 hex codes in this order: **main, background, highlight, button, whatsapp**, then click **Apply pasted colours** (commas, spaces or new lines between codes are fine; a header line is ignored). **Your colours now** shows the codes in use, ready to copy.
- **Colours tab**: pick a **Colour preset** first. Then change any single colour with the colour box or by typing a code like `#01411C`. **Use preset colour** puts it back. The *main colour* should be dark, because it is used for text and the top bar.
- **Fonts tab**: font for headings, CAPITAL or normal headings, font for text. Urdu always uses Noto Nastaliq Urdu.
- **Shape & style tab**: corners (sharp → extra round), shadows, brushed-metal texture, the gold line above headings, rivet dots on cards.
- **Logo & icons tab**: logo for the top bar and footer, browser-tab icon (favicon), and the picture shown when a link is shared on WhatsApp/Facebook.
- **Live preview** also shows the **Brand kit** (colour codes to give printers and sign makers) and a **Readability check**. If a line says *Hard to read*, choose a darker colour.
- Click **Publish**. The website changes within about a minute (instantly if the webhook in step C is set up).
- To undo everything: choose the **Flag green & gold (current)** preset, clear the colours and **Publish**, or delete the Designer document (⋯ menu → Delete) to go back to the built-in design.

Note: the product and hero pictures that came with the website are drawings with fixed green colours. They do not change with the Designer. Replace them with real photos.

## 7. Client logos (strip under the main picture on the home page)
Open **/studio** → **Client logos**.
- **Add a logo:** click **+** → type the client's name, upload the logo (PNG/SVG with a transparent background, wide shape works best), optionally add their website → **Publish**.
- **Remove a logo:** open it → **⋯** menu → **Delete**. Or untick **Show on website** to hide it but keep it for later.
- **Change the order:** set **Order** (1 shows first, then 2, 3 …).
- Logos are shown in grey and turn to full colour when you point at them. If there are no logos, the strip is not shown at all.
- Only add real clients who are happy for their logo to appear on your website.

## 7b. About page (photos & story)
Open **About page (photos & story)**. Everything is optional; an empty part is simply hidden on the website.
- **Top of page:** main photo (shop front or showroom) and the year the business started (shows "Since 19xx").
- **Workshop photos:** add real photos with **+ Add item**. The first photo is shown largest. Drag to reorder. Up to 9.
- **Owner's message:** 2–3 true sentences, your name, role and (optional) photo.
Press **Publish**. Changes appear on the website within about a minute.

## 8. Things that are NOT in the admin panel (yet)
The main picture is in **Site settings**. The logo is in **Designer** (if empty, the logo in Site settings is used). Phone number, WhatsApp number, address and opening hours are still stored in the website file `content/site.json`, and the category links in the footer are fixed. Ask your developer or Claude to change those.

---

## One-time setup (done once, by you or your helper)

### A. Sanity (sanity.io/manage)
1. **API → CORS origins**: add `https://pakistanironsafeworks.com`, `https://www.pakistanironsafeworks.com`, `http://localhost:3000` (tick *Allow credentials* for each).
2. **Datasets → production**: make sure it is **Public**.
3. **Members → Invite**: invite everyone who should use the admin panel.

### B. Vercel (Project → Settings → Environment Variables)
| Name | Value |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `td56ez4q` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_REVALIDATE_SECRET` | a long random text you make up (save it) |
| `SANITY_API_READ_TOKEN` | *(only if you set the dataset to Private)* |

After adding variables, click **Redeploy**.

### C. Make changes show instantly (optional but recommended)
Sanity → **API → Webhooks → Create webhook**
- URL: `https://pakistanironsafeworks.com/api/revalidate?secret=YOUR_SECRET` (the same text as `SANITY_REVALIDATE_SECRET`)
- Trigger on: Create, Update, Delete
- Method: POST
Without this, changes still appear, after at most about one minute.

### D. Import everything that is on the website into the admin panel (once, no computer needed)
This copies all categories, products, gallery photos, pictures, the logo and the main picture into /studio so you can edit them.
1. Sanity -> **API -> Tokens -> Add API token** -> name `import`, role **Editor** -> copy the token.
2. Vercel -> **Settings -> Environment Variables** -> add `SANITY_WRITE_TOKEN` = the token. Then **Redeploy**.
3. When the new deployment is Ready, open this address in your browser (use your own secret text from step B):
   `https://pakistanironsafeworks.com/api/import-sanity?secret=YOUR_SECRET`
4. You should see `"ok": true` and numbers for pictures and documents created.
5. Open `/studio`: **Product**, **Category**, **Gallery photo** and **Site settings** are now filled.
6. **Important:** delete `SANITY_WRITE_TOKEN` in Vercel (this switches the import page off) and delete the `import` token in Sanity.

Running it twice is safe: nothing is duplicated and nothing you edited is overwritten.
Note: the website only has placeholder drawings, not real photos. After the import, replace them with your real photos in /studio.

---

## If something goes wrong
- **Studio asks to add a CORS origin / shows an error**: add the website address under API → CORS origins (step A1).
- **I published but nothing changed**: wait one minute and refresh; check the webhook (step C).
- **Products disappeared**: if the admin panel is empty, the site shows the built-in starter products. If Sanity is unreachable, it also falls back to them.
- **A product doesn't appear**: check it has a Category, a web address part, a one-line description, and Visibility = Visible.
