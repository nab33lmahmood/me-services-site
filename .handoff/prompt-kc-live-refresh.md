# ME Services site: ME Kind Cloud live and founding partners (marketing refresh)

## Decision
- ME Kind Cloud is live in production (since November 2026). Remove every "pilot" and "Going live November 2026" reference across the site.
- Position the product as live, with founding partner places open, and show more capability with new screenshots.
- Approved design: Claude canvas "ME Kind Cloud product page redesign". Copy below is final. Australian English. No em dashes anywhere.
- Six new screenshots are already in public/screenshots/kind-cloud/: kc-dashboard.jpg, kc-home.jpg, kc-donors.jpg, kc-regular-giving.jpg, kc-events.jpg, kc-insights.jpg. They will be replaced later at higher resolution under the same filenames, so reference them by these exact names. Do not delete the old .png files.
- Reuse existing classes and tokens (products-flagship, kind-cloud-feature, group-card, closing-cta, status-pill, btn variants). New CSS only where no class fits, in app/globals.css under a "/* Kind Cloud live refresh */" comment, brand tokens only.

## Steps
1. app/page.tsx (home)
   - ME Products card body: "Operations software for charities and welfare organisations. ME Kind Cloud is live, with founding partner places open. ME Pulse in development."
   - Its pill text: "Live" (keep status-pill--green).
   - Featured product section:
     - Eyebrow row: "Featured product" plus a small green "Live" pill beside it.
     - Body: "Donors, pledges, regular giving, events and AI-assisted reporting in one platform, in every currency your chapters work in."
     - Highlight: "Live since November 2026 with a UK-headquartered welfare charity running chapters on three continents. Founding partner places now open."
     - Remove the separate founding partner paragraph (the highlight now covers it).
     - Buttons: primary gold "Become a founding partner" to /contact?subject=ME+Kind+Cloud+founding+partner; secondary "See what it does" to /products/kind-cloud.
     - Image: /screenshots/kind-cloud/kc-home.jpg, alt "ME Kind Cloud home workspace showing campaigns, supporters and giving, and insights".

2. app/products/page.tsx
   - Badge "In pilot" becomes "Live in production", styled green (Green #1A7F4B text on a light green background, small dot before the text). Add a modifier class if products-flagship__live-badge is not already green.
   - Value line: "Every donor, every chapter, every currency. One calm workspace."
   - Benefits list (replace all four):
     - "Donors, pledges, regular giving, events and phone donations in one platform"
     - "Multi-currency chapters across countries, no fake conversions"
     - "Automatic receipts, finance coding and Xero export your finance team will trust"
     - "AI-assisted reporting that turns data into board-ready insight"
   - Add one proof line under the list, using the existing highlight style if one exists: "Live since November 2026 with a UK-headquartered welfare charity running chapters on three continents."
   - Chips: "Live in production", "Trustees always free", "No per-donor fees", "Multi-currency", "AI reporting".
   - Buttons: primary gold "Become a founding partner" to /contact?subject=ME+Kind+Cloud+founding+partner; secondary "See what it does" to /products/kind-cloud. Remove the external link to the app.
   - Screenshot: /screenshots/kind-cloud/kc-dashboard.jpg, alt "ME Kind Cloud dashboard showing raised totals by currency, regular giving, chapter totals and items needing attention".

3. app/products/kind-cloud/page.tsx
   - Hero eyebrow row: "ME Kind Cloud" plus the green "Live in production" badge from step 2.
   - Hero heading: "Every donor, every chapter, every currency. One calm workspace."
   - Hero subheading: "ME Kind Cloud runs fundraising, donors, pledges, regular giving, events and reporting for multi-chapter charities. Now live with a UK-headquartered welfare charity running chapters on three continents."
   - Hero buttons: primary gold "Become a founding partner" to #founding-partners; keep the "See it in action" scroll link.
   - Hero browser frame image: kc-dashboard.jpg with the alt from step 2.
   - valueItems: replace the Speed item with { label: 'Status', title: 'Live in production' }. Keep the others.
   - features: replace with these four (keep alternating accents):
     - Donors / "Know every supporter, across every chapter" / "Full giving history, segments for new, active, lapsed and top donors, and duplicate review before records multiply. Chapter teams see their own supporters. Head office sees everyone."
     - Regular giving and pledges / "Committed income you can see and collect" / "Monthly gifts by card or direct debit, failed payments flagged the day they fail, and pledges with instalments, reminders and an owner for every follow-up."
     - Appeals and events / "From gala dinner to giving day, in one view" / "Run appeals and causes, sell tickets, take pledges on the night and see what every event raised, in its own currency, the moment it closes."
     - Reporting and AI / "Board-ready in minutes, not a weekend" / "Donation and pledge reports, a monthly MI pack and an AI Impact Report written from your own data, ready for trustees to read."
   - Add a four-card row directly after the features section (white cards, navy top rule, reuse group-card if it fits):
     - "Contact Centre built in" / "Take phone donations, dial supporters and log every call, on your own phone numbers."
     - "Finance that reconciles" / "Finance coding on every gift, payout reconciliation and a Xero export your finance team will trust."
     - "Receipts that send themselves" / "Fast entry for desk and phone gifts, with automatic receipts and an undo window for mistakes."
     - "Your data, always" / "Each charity owns its data and can export it in full at any time. Role-based access for every chapter."
   - Gallery subtitle: "Real screens from the live platform, shown with demo data."
   - galleryItems: replace with these six, all org 'KindNest Foundation'. Add a 'kindnest' orgVariant in ProductGalleryCarousel.tsx styled like the existing variants (navy chip, gold text).
     - kc-dashboard.jpg, featured true / "One view across every chapter and currency" / "Totals stay in the currency they were given in, with regular giving, chapter progress and what needs attention on one screen."
     - kc-home.jpg / "Every module, one calm workspace" / "Campaigns, supporters and giving, and insights, each one click from home."
     - kc-donors.jpg / "Every supporter, every chapter" / "Segments, giving totals and last gift at a glance, with duplicate review built in."
     - kc-regular-giving.jpg / "Regular giving you can count on" / "Monthly gifts by appeal, with failed payments flagged so nothing quietly lapses."
     - kc-events.jpg / "Events with the money attached" / "Tickets sold and funds raised for every event, in its own currency."
     - kc-insights.jpg, featured true / "Board-ready reports in minutes" / "AI Impact Report, Campaign Intelligence and a Coordinator Brief, generated from live data."
   - Replace the "Built alongside ... Going live November 2026." card with a founding partner section, id="founding-partners", Gold Wash background (#FBF5E6), two columns on desktop, stacked on mobile:
     - Left: eyebrow "Founding partners"; heading "A small number of places, for charities that want to shape what comes next."; body "Founding partners join on terms agreed in writing with each charity, and work directly with the team building the platform."; buttons primary navy "Book a discovery call" to /contact?subject=ME+Kind+Cloud+founding+partner, secondary "Book a walkthrough" to /contact?subject=ME+Kind+Cloud+walkthrough.
     - Right: white card, label "What founding partners get", five rows with a green check icon (reuse the BenefitCheck svg pattern from products/page.tsx):
       "A direct say in the roadmap, with your workflows built in, not bolted on"
       "Founding terms held for the length of your agreement"
       "Hands-on migration of your existing donor and giving data"
       "Parallel run and go-live support, then a named contact"
       "Full data ownership and export at any time"
   - Closing CTA: heading "Ready to see it with your own data?"; body "Book a walkthrough and we will show you ME Kind Cloud set up the way your charity runs."; button "Book a walkthrough" to /contact?subject=ME+Kind+Cloud+walkthrough.
   - Update the page metadata description if present to: "ME Kind Cloud is live: donor, pledge, regular giving, events and reporting software for multi-chapter charities. Founding partner places open."

4. Search the whole repo (app, components, content) for "pilot", "Pilot", "Going live" and "going live". Report every remaining hit. Change only Kind Cloud references.

5. Check /, /products and /products/kind-cloud at 375, 768, 1440 and 1920: no horizontal scroll, screenshots keep aspect ratio (width 100%, height auto), founding partner columns stack under 1024px, all buttons at least 44px tall.

## Tests
- npx next build must pass.
- Skip lint. No e2e.

## Report
Write .handoff/report.md with:
- Files changed and any CSS classes added.
- Result of the step 4 search (should be zero Kind Cloud pilot references).
- Confirmation of the step 5 checks.
- Build result.

Do not print .env contents. Do not run any git commands.
