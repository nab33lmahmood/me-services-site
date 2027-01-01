# PULSE sign-up page

ADD_PRIVACY_SENTENCE was set to yes, so step 6 ran.

## Files changed
- `public/images/pulse-cover.jpg` (copied in; see differences below)
- `content/pulse.ts` (new): `PULSE_FORM_ID` and `PULSE_NEWSLETTER_URL`
- `app/pulse/page.tsx` (new)
- `app/pulse/PulseInterestForm.tsx` (new)
- `app/globals.css`: new `pulse-page` rules only
- `next.config.ts`: `https://formspree.io` added to `connect-src`
- `app/products/page.tsx`: book card button now links to `/pulse` in the same tab
- `app/page.tsx`: ME Content pill and PULSE link
- `components/LegalPage.tsx`: optional `lastUpdated` prop, default `Last updated: 9 November 2026`
- `app/privacy/page.tsx`: books sentence in section 3, last updated 1 January 2027

The contact form was not changed. It still posts to Formspree `mrevboep` and still sends lead capture.

## Checks
- `npm run check:globals-css`: opening 945, closing 945, difference 0.
- `npx next build`: passed. Next.js 14.2.35 compiled and listed `/pulse` as a static route.
- `/pulse`, `/products` and `/` at 375, 768, 1024 and 1440: no sideways scroll. Cover kept its 2:3 ratio (`width` 100%, `height` auto). Form button 52px. Home PULSE link 44px. Products buttons at least 52px.
- `/pulse` layouts: three columns at 1024 and 1440; cover and text side by side with the form below at 768; eyebrow and H1, then small cover beside the phone copy, then the form, at 375. Phone copy is the short paragraph. Wider copy shows from 768 up.
- Keyboard on `/pulse`: Tab moves name, email, radios, consent, privacy policy, Keep me posted. Arrow keys change the interest choice. Space toggles consent. Consent starts unticked. The first interest option starts selected.
- Form action is `https://formspree.io/f/mrpkddqq`, method POST. The form was not submitted.
- Products "Hear about the launch first" goes to `/pulse` in the same tab. Home "Hear when PULSE is out" does the same. ME Pulse card is unchanged.
- Privacy shows the books sentence and 1 January 2027. Terms still shows 9 November 2026.
- CSP `connect-src` now includes `https://formspree.io`. Cover URL returns 200.
- Changed files: no em dashes. No launch date more exact than early 2027. No price or payment step.

## Differences from the prompt
- The prompt was not in `.handoff/`. It was read from the PULSE Website folder next to the cover and mockups.
- `public/images/pulse-cover.jpg` was missing. The approved 800 x 1200 file from that Website folder was copied in. No cover was drawn.
- Newsletter URL now lives in `content/pulse.ts` so `/pulse` can import it. It was removed from the products page.
- Success state uses the products BenefitCheck stroke, as the prompt asked. The phone mockup shows a circled check.
- At 1024 the three-column layout is tight because of the existing content wrapper padding. It still fits with no sideways scroll.
