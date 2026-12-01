---
name: Netlify launch visibility
description: Public access checks required when moving the client website from Wix to Netlify
---

A successful Netlify deploy is not proof that visitors can access the site. Check the production site's visibility and make a signed-out request before treating the migration as complete.

**Why:** The new Netlify experience can create private projects by default. The site rendered for the signed-in owner while its production Netlify URL returned HTTP 401 to an unauthenticated check.

**How to apply:** Follow Netlify's current Project visibility documentation. Ask the owner to make production deploys Public when they are ready to launch; previews can stay private. Verify domain DNS and HTTPS separately, and never interpret a signed-in dashboard preview as a public availability check.
