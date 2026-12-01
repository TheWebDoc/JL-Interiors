# JL Interiors: Netlify upload and Wix domain setup

## 1. Upload the prepared website

1. Sign in to the Netlify account that should own the client's website.
2. Unzip `jl-interiors-netlify-ready.zip`.
3. Open the extracted folder. `index.html`, `assets`, `images`, `fonts`,
   `_redirects` and `_headers` must be directly inside it.
4. If a Netlify project already exists, use its **Drop new files** or manual deploy
   upload area. Upload this extracted folder to replace the broken deploy; do not
   delete the project. To create a project instead, use https://app.netlify.com/drop.
5. Open the project's `.netlify.app` address. Keep Wix DNS unchanged for now.

The ZIP has `index.html` at its root, with no wrapper folder or extra instructions
folder. Uploading the ZIP itself is only appropriate if Netlify explicitly accepts
ZIP files in that upload area; the extracted site folder is the unambiguous option.

This is a pre-built site. No API keys, database, build command or Replit subscription
are required to run this exported copy on Netlify. Netlify's own account terms and
usage limits apply.

## 2. Enable and test quote forms before changing the domain

1. In the Netlify project's **Forms** area, enable form detection if it is not enabled.
2. If you enabled it after the first upload, open **Deploys** and upload the same
   extracted site folder again. Detection happens during deployment.
3. Confirm a form named **jl-quote-request** appears.
4. Under **Forms > Submission notifications**, add an email notification to the
   client-approved inbox. An external recipient may need to confirm the notification
   email; some accounts require a recipient to be an active Netlify team member.
5. Send an identifiable test from the website using an email address you control.
   Verify that it appears in **Forms**, check spam submissions if necessary, and
   confirm the notification reaches the inbox. A browser success message alone does
   not verify notification delivery.
6. Check the hero form, Contact form and a service-page form. The service should be
   preselected correctly. Confirm validation and error states.
7. Do not change the domain until submission handling and notifications are verified.

All quote forms share one Netlify form. The selected service is included in each
submission. The exported site does not call the Replit API or store new enquiries
in the Replit database. Existing database submissions are not transferred or deleted.
Netlify does not return the previous JL reference number, so the export does not
show a fabricated reference. The Replit preview retains its database form handling.

## 3. Check every page

Visit Home, Renovations, Services, all four service pages, Projects, About Us,
Careers and Contact. Open a service-page URL directly and refresh it to confirm
there is no 404. Check a phone-sized screen, logo, photos, phone/email links and
project galleries. The old `/s-projects-side-by-side` address redirects to Renovations.

## 4. Connect the Wix-managed domain

1. Keep the domain registered and renewed at Wix. Do not transfer the domain or
   replace nameservers just to move the website.
2. In Netlify **Domain management**, add **jlinteriors.ca** and **www.jlinteriors.ca**.
   With Wix managing DNS, use **www.jlinteriors.ca** as the primary domain.
3. Open **Pending DNS verification** for the exact DNS values Netlify provides.
4. In Wix **Domains**, open the three-dot menu beside **jlinteriors.ca** and find
   **Manage DNS Records**. Screenshot or record the current records before editing.
5. Change only the website records for the bare domain and `www`. Use Netlify's
   supplied A record for the bare domain and CNAME target for `www`. Replace
   conflicting Wix website records rather than leaving old website A/AAAA values
   alongside Netlify. Do not remove unrelated subdomains.
6. **Leave all email-related MX, TXT (SPF/DKIM/DMARC), and mail-related CNAME records
   untouched.** Leave the domain registration and email subscription active.
7. Wait for DNS changes, then confirm Netlify's HTTPS certificate is issued.
8. Check both `https://jlinteriors.ca` and `https://www.jlinteriors.ca`, redirects,
   contact forms and the client's email.
9. Keep the old Wix website available through the transition. Only review cancelling
   a Wix website-hosting plan after the move is verified and you have checked whether
   that plan includes anything else the client needs.

DNS can take hours to update globally. Do not repeatedly change records while
waiting. If the cutover fails, restore the old website DNS records saved in step 4.

## Future updates

Edits in Replit do not automatically update this manual Netlify deployment.
Generate a fresh export with `node scripts/package-jl-netlify.mjs`, then upload its
site folder to the existing project's **Deploys** page (not Netlify Drop, which
would create a different project). Recheck form detection after each upload.

If a Git deployment is preferred later, the repository-root `netlify.toml` contains
the build command and publish directory. Keep the whole pnpm workspace, leave the
base directory at the repository root, and use the existing pnpm lockfile.

Official references:
- https://docs.netlify.com/manage/forms/setup/
- https://docs.netlify.com/manage/forms/notifications/
- https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/
- https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site
