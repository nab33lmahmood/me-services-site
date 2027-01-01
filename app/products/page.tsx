import type { Metadata } from 'next'
import Link from 'next/link'
import ContentWrapper from '@/components/ContentWrapper'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'Products | Mindful Engagement',
  description:
    'ME Kind Cloud for multi-chapter charities, the PULSE book, and ME Pulse for operational health. Two products and a book, one belief.',
}

const kindCloudBenefits = [
  'Donors, pledges, regular giving, events and phone donations in one platform',
  'Multi-currency chapters across countries, no fake conversions',
  'Automatic receipts, finance coding and Xero export',
  'AI-assisted reporting that turns data into board-ready insight',
]

const pulseTiles = [
  {
    href: '#kind-cloud',
    name: 'ME Kind Cloud',
    detail: 'Software for charities',
    badge: 'Onboarding now',
    badgeClass: 'products-page__badge products-page__badge--green',
  },
  {
    href: '#pulse-book',
    name: 'PULSE',
    detail: 'The book',
    badge: 'Early 2027',
    badgeClass: 'products-page__badge products-page__badge--gold',
  },
  {
    href: '#me-pulse',
    name: 'ME Pulse',
    detail: 'The app',
    badge: 'Early access soon',
    badgeClass: 'products-page__badge products-page__badge--gold',
  },
]

const exampleStandards = [
  {
    status: 'green',
    hidden: 'Healthy',
    text: 'The right people are in the right roles.',
  },
  {
    status: 'amber',
    hidden: 'Needs attention',
    text: 'My energy and judgement are sufficient to lead with clarity.',
  },
  {
    status: 'red',
    hidden: 'Action needed',
    text: 'No surprise is reaching the board without prior communication.',
  },
]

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

export default function ProductsPage() {
  return (
    <>
      <Nav />

      <section className="page-hero products-page__hero">
        <ContentWrapper>
          <p className="eyebrow eyebrow--light-gold">Products</p>
          <h1 className="page-hero__heading">
            Two products and a book.
            <br />
            One belief.
          </h1>
          <p className="page-hero__subheading products-page__hero-line">
            Know what is healthy, fix what is not.
          </p>

          <div className="products-page__tiles">
            {pulseTiles.map((tile) => (
              <a key={tile.href} href={tile.href} className="products-page__tile">
                <span className="products-page__tile-copy">
                  <span className="products-page__tile-name">{tile.name}</span>
                  <span className="products-page__tile-detail">{tile.detail}</span>
                </span>
                <span className={tile.badgeClass}>{tile.badge}</span>
              </a>
            ))}
          </div>
        </ContentWrapper>
      </section>

      <section
        id="kind-cloud"
        className="section--off-white products-page__kc"
      >
        <ContentWrapper>
          <div className="products-page__kc-grid">
            <div className="products-page__kc-intro">
              <div className="products-page__kc-eyebrow">
                <p className="eyebrow eyebrow--gold">For charities</p>
                <span className="products-page__badge products-page__badge--green">
                  Onboarding now
                </span>
              </div>
              <h2 className="products-page__kc-heading">ME Kind Cloud</h2>
              <p className="products-flagship__value">
                Every donor, every chapter, every currency. One calm workspace.
              </p>
            </div>

            <div className="products-page__kc-visual">
              <img
                src="/screenshots/kind-cloud/kc-dashboard.jpg"
                alt="ME Kind Cloud dashboard showing raised totals by currency, regular giving, chapter totals and items needing attention"
                className="products-page__kc-image"
              />
              <p className="products-page__kc-caption">
                Founding partner onboarding now.
              </p>
            </div>

            <div className="products-page__kc-rest">
              <ul className="products-flagship__benefits">
                {kindCloudBenefits.map((benefit) => (
                  <li key={benefit} className="products-flagship__benefit">
                    <BenefitCheck />
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="products-page__kc-trust">
                Trustees always free. No per-donor fees.
              </p>
              <div className="products-page__kc-buttons">
                <Link
                  href="/contact?subject=ME+Kind+Cloud+founding+partner"
                  className="btn btn--gold-cta"
                >
                  Become a founding partner
                </Link>
                <Link href="/products/kind-cloud" className="btn btn--secondary">
                  See what it does
                </Link>
              </div>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="section--white products-page__idea">
        <ContentWrapper>
          <p className="eyebrow eyebrow--navy products-page__idea-eyebrow">
            One idea, two ways to use it
          </p>
          <h2 className="products-page__idea-heading">
            Most tools ask what you need to do.
            <br />
            <span className="products-page__idea-heading-accent">
              We ask what must always be true.
            </span>
          </h2>

          <div className="products-page__cards">
            <article
              id="pulse-book"
              className="products-page__card products-page__card--book"
            >
              <img
                src="/images/pulse-cover.jpg"
                alt="Cover of PULSE: What Must Always Be True, by Nabeel Mahmood"
                className="products-page__cover"
                width={800}
                height={1200}
              />
              <div className="products-page__card-copy">
                <p className="eyebrow eyebrow--light-gold">The book</p>
                <h3 className="products-page__card-heading">PULSE</h3>
                <p className="products-page__card-lead">
                  Read it in an evening. Use it on Monday.
                </p>
                <p className="products-page__card-body">
                  Name your domains, write the standards that must always be
                  true, check them once a week, and take one action when one
                  turns red.
                </p>
                <span className="products-page__badge products-page__badge--gold">
                  Coming early 2027
                </span>
              </div>
              <Link
                href="/pulse"
                className="btn btn--secondary products-page__card-cta"
              >
                Hear about the launch first &rarr;
              </Link>
            </article>

            <article
              id="me-pulse"
              className="products-page__card products-page__card--app"
            >
              <p className="eyebrow eyebrow--navy">The app</p>
              <div className="products-page__app-title">
                <h3 className="products-page__card-heading products-page__card-heading--navy">
                  ME Pulse
                </h3>
                <span className="products-page__badge products-page__badge--gold">
                  Early access soon
                </span>
              </div>
              <p className="products-page__card-body products-page__card-body--app">
                A weekly fifteen-minute check across the domains that matter, so
                the things that quietly degrade get caught while they are still
                small.
              </p>
              <ul className="products-page__standards">
                {exampleStandards.map((item) => (
                  <li key={item.text} className="products-page__standard">
                    <span
                      className={`products-page__dot products-page__dot--${item.status}`}
                      aria-hidden="true"
                    />
                    <span className="visually-hidden">{item.hidden}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
              <p className="products-page__standards-note">
                Example standards from the book
              </p>
              <Link
                href="/contact"
                className="btn btn--primary products-page__card-cta"
              >
                Join the early access list &rarr;
              </Link>
            </article>
          </div>
        </ContentWrapper>
      </section>

      <Footer />
    </>
  )
}
