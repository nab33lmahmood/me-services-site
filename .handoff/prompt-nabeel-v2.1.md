# ME Services: /nabeel v2.1 layout tightening (wide screens)

## Decision
- On wide screens (2560px tested) the hero ignores the site's page container: copy is pinned to the far left, the portrait bleeds to the right viewport edge, and neither aligns with the nav. Large empty navy area in between. Hero is also too tall.
- Fix: every /nabeel section uses the same container and max-width as the Nav. Hero becomes a contained two-column composition. No copy changes. No changes outside /nabeel styles.

## Steps
1. Find the container class and max-width the Nav uses. Apply that same container to the inner content of every /nabeel section. Section backgrounds stay full bleed; content never does.
2. Hero:
   - Remove min-height: 88vh. Use padding-block clamp(64px, 8vw, 120px) and min-height: min(80vh, 760px).
   - Inside the container: grid 7/5 at 1024px and up, align-items center, column gap clamp(32px, 5vw, 80px).
   - Portrait: stays in its grid column (no viewport bleed). aspect-ratio 4/5, width 100%, max-height 620px, object-fit cover, object-position top centre, 4px gold left rule kept, bottom navy fade kept. Remove the flush-to-edge positioning.
   - Name: clamp(3.5rem, 6vw, 6rem).
   - Creed: max-width 24ch, clamp(1.375rem, 2vw, 2rem), no forced narrow width.
   - Twenty-years line: max-width 46ch, 1.125rem.
   - Mobile (under 1024px): unchanged order (portrait then text), portrait max-height 60vh.
3. Apply the same container check to manifesto, story, track record, sectors, standards board, focus list, book and CTA. Any section whose content spans wider than the Nav container gets wrapped. Keep each section's own inner max-widths (for example the standards card 880px).
4. Reduce vertical padding on all /nabeel sections to clamp(64px, 8vw, 128px) top and bottom, except the manifesto, which keeps 160px on desktop.
5. Check at 375, 768, 1024, 1440, 1920 and 2560. At 1920 and 2560 the hero text left edge and portrait right edge must line up with the Nav logo and the last Nav item. No horizontal scroll.

## Tests
- npx next build must pass.
- Skip lint. No e2e.

## Report
Write .handoff/report.md with:
- Container class used and its max-width.
- Sections changed.
- Confirmation of alignment with the Nav at 1920 and 2560.
- Build result.

Do not print .env contents. Do not run any git commands.
