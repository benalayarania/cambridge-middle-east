# Launch day: replace the current site on cme-qatar.com

Everything in the code is ready on the branch **`launch/cme-qatar-domain`**: it builds the site for `https://www.cme-qatar.com` (root address, search-engine indexing, sitemap, canonical links). Only account and DNS steps remain. Do them **in this order**. Full explanations: `Cambridge-Middle-East-Website-Deployment-and-Handover-Guide.pdf`, Chapters 4–6.

> Never send a password by email or chat. The founder logs in himself (screen-share is fine) or adds the developer as a delegated user.

## A. The day before (founder + developer, 30 min)
1. **Company GitHub account.** The founder creates a free account (e.g. `cme-qatar`) and turns on two-factor authentication.
2. **Transfer the repository** to it: GitHub → repository **Settings → General → Transfer ownership**. The founder accepts the email invitation. (The developer can keep a portfolio copy by forking it back.)
3. **Back up the current website**: export the project from Manus (or save every page). Keep it on the company drive.
4. **Screenshot the full DNS records page** of cme-qatar.com at the registrar. This is the way back.
5. If the registrar allows it, lower the **TTL** of the `@` and `www` records to 300 seconds (faster switch and roll-back).

## B. Launch (about 30 min of work, then waiting)
1. **Connect the domain in GitHub**: repository **Settings → Pages → Custom domain** → `www.cme-qatar.com` → Save.
2. **Publish the launch version**: on GitHub open a pull request from `launch/cme-qatar-domain` into `main` and merge it. The site is rebuilt for the domain in about one minute (Actions tab shows a green tick).
   *From this moment the old `github.io/cambridge-middle-east` preview address stops working; that is expected.*
3. **Change only these DNS records** at the registrar:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | `<company-github-account>.github.io` (e.g. `cme-qatar.github.io`) |

   Delete the old `@` A record (today `104.18.27.246`) and the old `www` record.
   **Do not touch:** MX `smtp.google.com` (company email), the TXT records, the nameservers.
4. **Disconnect cme-qatar.com from Manus** (domain settings of the Manus project), so the old site no longer claims the domain.
5. Wait until GitHub shows the domain as verified (minutes to a few hours), then tick **Enforce HTTPS** on the same Pages settings page.

## C. Check (15 min)
- `https://www.cme-qatar.com` and `https://cme-qatar.com` open the new site with a padlock; `http://` redirects to `https://`.
- Open `https://www.cme-qatar.com/ar/contact` directly: the Arabic contact page appears.
- Send an email to and from a company address: email still works.
- Run the launch checklist in the guide, Chapter 6 (English, Arabic, phone, forms, chat, WhatsApp).
- In Google Search Console (the domain is already verified there), submit `https://www.cme-qatar.com/sitemap.xml`.

## D. Optional, any time after launch
- **Receive enquiries directly:** create a form service (e.g. Formspree) for the company's enquiry inbox, then in GitHub **Settings → Secrets and variables → Actions → Variables** add `FORM_ENDPOINT` with its URL, and re-run the "Deploy to GitHub Pages" workflow. No code change needed.
- **Remove the developer's access** to GitHub, the registrar and Manus once everything works.

## If something goes wrong
Put back the old DNS records from the screenshot (step A4). The old Manus site returns as soon as the records spread; email is not affected either way.
