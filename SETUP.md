# Wishlist setup

## Turn on "I'm getting this" (one time, about 5 minutes)

Claims are saved to a Google Sheet through a small script, so family never needs an account.

1. Open **sheets.new** and name the sheet `Wishlist claims`.
2. In the sheet, go to **Extensions → Apps Script**. Delete what's there, paste everything from `apps-script/Code.gs`, and click **Save**.
3. Click **Deploy → New deployment**. Click the gear icon and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy** and allow access. Google will warn that the app isn't verified. That's expected for your own script: click **Advanced → Go to (project name)**.
5. Copy the **Web app URL** (it ends in `/exec`).
6. Open `config.js` in this repo on GitHub, click the pencil icon, paste the URL between the quotes after `claimsUrl:`, and commit.

To keep the surprise, don't open the sheet's **Claims** tab.

## Add or remove an item (under a minute)

Open `items.json` on GitHub and click the pencil icon.

- **Add:** copy any block from `{` to `},`, paste it, and change the fields. Give it a new `id`. `tier` is `under25`, `mid` or `big`. Add `"split": true` if people can go in on it together.
- **Remove:** delete the item's block (keep the commas valid).

Commit, and the site updates within a minute or so. Or just ask Claude to do it.
