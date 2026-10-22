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

## 6. Things that are NOT in the admin panel (yet)
Phone number, WhatsApp number, address, opening hours and the home-page main picture are still stored in the website files (`content/site.json` and `public/`). Ask your developer or Claude to change them.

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

### D. Import the starter products (once)
1. Sanity → **API → Tokens → Add API token** → name `import`, role **Editor** → copy the token.
2. On a computer with this project, create a file named `.env.local` containing: `SANITY_WRITE_TOKEN=paste-token-here`
3. Run: `npm install` then `npm run import:sanity`
4. In Sanity, delete the `import` token afterwards. **Never commit `.env.local` to GitHub.**

Until you import, the website keeps showing the built-in starter products, so nothing breaks.

---

## If something goes wrong
- **Studio asks to add a CORS origin / shows an error**: add the website address under API → CORS origins (step A1).
- **I published but nothing changed**: wait one minute and refresh; check the webhook (step C).
- **Products disappeared**: if the admin panel is empty, the site shows the built-in starter products. If Sanity is unreachable, it also falls back to them.
- **A product doesn't appear**: check it has a Category, a web address part, a one-line description, and Visibility = Visible.
