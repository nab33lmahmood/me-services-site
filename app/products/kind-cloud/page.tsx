import type { Metadata } from 'next'
import Link from 'next/link'
import ContentWrapper from '@/components/ContentWrapper'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import ProductGalleryCarousel from './ProductGalleryCarousel'

export const metadata: Metadata = {
  title: 'ME Kind Cloud | Mindful Engagement',
  description:
    'ME Kind Cloud is live: donor, pledge, regular giving, events and reporting software for multi-chapter charities. Founding partner places open.',
}

const features = [
  {
    eyebrow: 'Donors',
    title: 'Know every supporter, across every chapter',
    body: 'Full giving history, segments for new, active, lapsed and top donors, and duplicate review before records multiply. Chapter teams see their own supporters. Head office sees everyone.',
    accent: 'gold' as const,
  },
  {
    eyebrow: 'Regular giving and pledges',
    title: 'Committed income you can see and collect',
    body: 'Monthly gifts by card or direct debit, failed payments flagged the day they fail, and pledges with instalments, reminders and an owner for every follow-up.',
    accent: 'navy' as const,
  },
  {
    eyebrow: 'Appeals and events',
    title: 'From gala dinner to giving day, in one view',
    body: 'Run appeals and causes, sell tickets, take pledges on the night and see what every event raised, in its own currency, the moment it closes.',
    accent: 'gold' as const,
  },
  {
    eyebrow: 'Reporting and AI',
    title: 'Board-ready in minutes, not a weekend',
    body: 'Donation and pledge reports, a monthly MI pack and an AI Impact Report written from your own data, ready for trustees to read.',
    accent: 'navy' as const,
  },
]

const moreCapabilities = [
  {
    title: 'Contact Centre built in',
    body: 'Take phone donations, dial supporters and log every call, on your own phone numbers.',
  },
  {
    title: 'Finance that reconciles',
    body: 'Finance coding on every gift, payout reconciliation and a Xero export your finance team will trust.',
  },
  {
    title: 'Receipts that send themselves',
    body: 'Fast entry for desk and phone gifts, with automatic receipts and an undo window for mistakes.',
  },
  {
    title: 'Your data, always',
    body: 'Each charity owns its data and can export it in full at any time. Role-based access for every chapter.',
  },
]

const valueItems = [
  { label: 'Governance', title: 'Trustees always free' },
  { label: 'Transparency', title: 'No per-donor fees' },
  { label: 'Status', title: 'Live in production' },
  { label: 'Efficiency', title: 'Time saved every month' },
]

const foundingBenefits = [
  'A direct say in the roadmap, with your workflows built in, not bolted on',
  'Founding terms held for the length of your agreement',
  'Hands-on migration of your existing donor and giving data',
  'Parallel run and go-live support, then a named contact',
  'Full data ownership and export at any time',
]

const galleryItems = [
  {
    filename: 'kc-dashboard.jpg',
    featured: true,
    org: 'KindNest Foundation',
    orgVariant: 'kindnest' as const,
    headline: 'One view across every chapter and currency',
    caption:
      'Totals stay in the currency they were given in, with regular giving, chapter progress and what needs attention on one screen.',
  },
  {
    filename: 'kc-home.jpg',
    featured: false,
    org: 'KindNest Foundation',
    orgVariant: 'kindnest' as const,
    headline: 'Every module, one calm workspace',
    caption:
      'Campaigns, supporters and giving, and insights, each one click from home.',
  },
  {
    filename: 'kc-donors.jpg',
    featured: false,
    org: 'KindNest Foundation',
    orgVariant: 'kindnest' as const,
    headline: 'Every supporter, every chapter',
    caption:
      'Segments, giving totals and last gift at a glance, with duplicate review built in.',
  },
  {
    filename: 'kc-regular-giving.jpg',
    featured: false,
    org: 'KindNest Foundation',
    orgVariant: 'kindnest' as const,
    headline: 'Regular giving you can count on',
    caption:
      'Monthly gifts by appeal, with failed payments flagged so nothing quietly lapses.',
  },
  {
    filename: 'kc-events.jpg',
    featured: false,
    org: 'KindNest Foundation',
    orgVariant: 'kindnest' as const,
    headline: 'Events with the money attached',
    caption:
      'Tickets sold and funds raised for every event, in its own currency.',
  },
  {
    filename: 'kc-insights.jpg',
    featured: true,
    org: 'KindNest Foundation',
    orgVariant: 'kindnest' as const,
    headline: 'Board-ready reports in minutes',
    caption:
      'AI Impact Report, Campaign Intelligence and a Coordinator Brief, generated from live data.',
  },
]

const dashboardAlt =
  'ME Kind Cloud dashboard showing raised totals by currency, regular giving, chapter totals and items needing attention'

function BenefitCheck() {
  return (
    <svg
      className="products-flagship__check"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

export default function KindCloudPage() {
  return (
    <>
      <Nav />

      <section className="page-hero page-hero--kind-cloud">
        <ContentWrapper>
          <div className="kind-cloud-hero__grid">
            <div className="kind-cloud-hero__content">
              <div className="kc-eyebrow-row">
                <p className="eyebrow eyebrow--gold">ME Kind Cloud</p>
                <span className="products-flagship__live-badge">
                  Live in production
                </span>
              </div>
              <h1 className="page-hero__heading">
                Every donor, every chapter, every currency. One calm workspace.
              </h1>
              <p className="page-hero__subheading">
                ME Kind Cloud runs fundraising, donors, pledges, regular giving,
                events and reporting for multi-chapter charities. Now live with
                a UK-headquartered welfare charity running chapters on three
                continents.
              </p>
              <div className="hero__buttons">
                <a href="#founding-partners" className="btn btn--gold-cta">
                  Become a founding partner
                </a>
              </div>
              <a href="#product-gallery" className="kind-cloud-hero__scroll-link">
                See it in action
              </a>
            </div>

            <div className="kind-cloud-hero__visual">
              <div className="kind-cloud-browser-frame">
                <div className="kind-cloud-browser-frame__chrome" aria-hidden="true">
                  <span className="kind-cloud-browser-frame__dot" />
                  <span className="kind-cloud-browser-frame__dot" />
                  <span className="kind-cloud-browser-frame__dot" />
                </div>
                <img
                  src="/screenshots/kind-cloud/kc-dashboard.jpg"
                  alt={dashboardAlt}
                  className="kind-cloud-browser-frame__image"
                />
              </div>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="kind-cloud-trust-strip" aria-label="Why charities choose us">
        <ContentWrapper>
          <p className="kind-cloud-trust-strip__tagline">
            Built different. Platform pricing that respects how charities
            actually operate.
          </p>
          <div className="kind-cloud-trust-strip__grid">
            {valueItems.map((item) => (
              <div key={item.title} className="kind-cloud-trust-strip__item">
                <p className="kind-cloud-trust-strip__label">{item.label}</p>
                <p className="kind-cloud-trust-strip__value">{item.title}</p>
              </div>
            ))}
          </div>
        </ContentWrapper>
      </section>

      <section
        className="section--off-white kind-cloud-combined"
        style={{
          paddingTop: 'var(--me-space-6)',
          paddingBottom: 'var(--me-space-6)',
        }}
      >
        <ContentWrapper>
          <div className="two-col two-col--35-65">
            <div className="two-col__content">
              <p className="eyebrow eyebrow--gold">The problem</p>
              <h2 className="kind-cloud-section-heading">
                Growth fractures donor visibility
              </h2>
              <p className="kind-cloud-problem__body">
                When a charity grows from a single operation into multiple
                country chapters, donor visibility starts to fracture. Teams work
                in separate spreadsheets, currencies differ, and nobody has a
                reliable picture of who gave what, where, and when.
              </p>
              <p className="kind-cloud-problem__body">
                Coordination breaks down at the seams. Pledges go unfulfilled
                because fulfilment tracking lives in one chapter but the donor
                relationship lives in another. Leadership ends up reconciling
                reports instead of running programmes.
              </p>
            </div>

            <div className="two-col__detail">
              <p className="eyebrow eyebrow--gold">What it does</p>
              <h2 className="kind-cloud-section-heading">
                Built for how charities actually operate.
              </h2>

              <div className="kind-cloud-features-grid">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className={`kind-cloud-feature-item kind-cloud-feature-item--${feature.accent}`}
                  >
                    <p className="kind-cloud-feature-item__eyebrow">
                      {feature.eyebrow}
                    </p>
                    <h3 className="kind-cloud-feature-item__title">
                      {feature.title}
                    </h3>
                    <p className="kind-cloud-feature-item__body">
                      {feature.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="section--off-white kc-more">
        <ContentWrapper>
          <div className="kc-more__grid">
            {moreCapabilities.map((item) => (
              <article
                key={item.title}
                className="group-card group-card--navy-accent kc-more__card"
              >
                <h3 className="group-card__title">{item.title}</h3>
                <p className="group-card__body">{item.body}</p>
              </article>
            ))}
          </div>
        </ContentWrapper>
      </section>

      <section
        id="product-gallery"
        className="product-gallery product-gallery--compact"
      >
        <ContentWrapper>
          <p className="eyebrow eyebrow--gold">Product in action</p>
          <h2 className="product-gallery__heading">See it working</h2>
          <p className="product-gallery__subtitle">
            Real screens from the live platform, shown with demo data.
          </p>

          <ProductGalleryCarousel items={galleryItems} />
        </ContentWrapper>
      </section>

      <section id="founding-partners" className="kc-founding">
        <ContentWrapper>
          <div className="kc-founding__grid">
            <div>
              <p className="eyebrow eyebrow--gold">Founding partners</p>
              <h2 className="kind-cloud-section-heading">
                A small number of places, for charities that want to shape what
                comes next.
              </h2>
              <p className="kind-cloud-problem__body">
                Founding partners join on terms agreed in writing with each
                charity, and work directly with the team building the platform.
              </p>
              <div className="kind-cloud-feature__buttons">
                <Link
                  href="/contact?subject=ME+Kind+Cloud+founding+partner"
                  className="btn btn--primary"
                >
                  Book a discovery call
                </Link>
                <Link
                  href="/contact?subject=ME+Kind+Cloud+walkthrough"
                  className="btn btn--secondary"
                >
                  Book a walkthrough
                </Link>
              </div>
            </div>

            <div className="group-card group-card--navy-accent kc-founding__card">
              <p className="eyebrow eyebrow--navy">What founding partners get</p>
              <ul className="products-flagship__benefits">
                {foundingBenefits.map((benefit) => (
                  <li key={benefit} className="products-flagship__benefit">
                    <BenefitCheck />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="closing-cta">
        <ContentWrapper>
          <div className="closing-cta__inner">
            <h2 className="closing-cta__heading">
              Ready to see it with your own data?
            </h2>
            <p className="closing-cta__body">
              Book a walkthrough and we will show you ME Kind Cloud set up the
              way your charity runs.
            </p>
            <div className="closing-cta__button">
              <Link
                href="/contact?subject=ME+Kind+Cloud+walkthrough"
                className="btn btn--gold-cta"
              >
                Book a walkthrough
              </Link>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <Footer />
    </>
  )
}
