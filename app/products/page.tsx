import type { Metadata } from 'next'
import Link from 'next/link'
import ContentWrapper from '@/components/ContentWrapper'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'

const NEWSLETTER_URL =
  'https://www.linkedin.com/newsletters/what-must-always-be-true-7534619927131963393'

export const metadata: Metadata = {
  title: 'Products | Mindful Engagement',
  description:
    'ME Kind Cloud for multi-chapter charity operations, and ME Pulse for operational health. Software built with the same philosophy as our advisory work.',
}

const kindCloudBenefits = [
  'Donors, pledges, regular giving, events and phone donations in one platform',
  'Multi-currency chapters across countries, no fake conversions',
  'Automatic receipts, finance coding and Xero export your finance team will trust',
  'AI-assisted reporting that turns data into board-ready insight',
]

const proofChips = [
  'Live in production',
  'Trustees always free',
  'No per-donor fees',
  'Multi-currency',
  'AI reporting',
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

      <section className="page-hero">
        <ContentWrapper>
          <p className="eyebrow eyebrow--light-gold">Products</p>
          <h1 className="page-hero__heading">
            Software built on the same philosophy.
          </h1>
          <p className="page-hero__subheading page-hero__subheading--products">
            The ME philosophy does not stop at consultancy. We build software
            with the same intent: tools that take the load off the people who
            run mission-driven organisations.
          </p>
        </ContentWrapper>
      </section>

      <section className="section--off-white section-pad--about">
        <ContentWrapper>
          <div className="products-flagship__grid">
            <div>
              <div className="products-flagship__eyebrow-row">
                <p className="eyebrow eyebrow--gold">Charity operations</p>
                <span className="products-flagship__live-badge">
                  Live in production
                </span>
              </div>
              <h2 className="products-flagship__heading">ME Kind Cloud</h2>
              <p className="products-flagship__value">
                Every donor, every chapter, every currency. One calm workspace.
              </p>
              <ul className="products-flagship__benefits">
                {kindCloudBenefits.map((benefit) => (
                  <li key={benefit} className="products-flagship__benefit">
                    <BenefitCheck />
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="kind-cloud-feature__highlight">
                Live since November 2026 with a UK-headquartered welfare charity
                running chapters on three continents.
              </p>
              <div className="products-flagship__chips">
                {proofChips.map((chip) => (
                  <span key={chip} className="products-proof-chip">
                    {chip}
                  </span>
                ))}
              </div>
              <div className="products-flagship__buttons">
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

            <div>
              <img
                src="/screenshots/kind-cloud/kc-dashboard.jpg"
                alt="ME Kind Cloud dashboard showing raised totals by currency, regular giving, chapter totals and items needing attention"
                className="products-flagship__screenshot"
              />
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="section--off-white products-pulse-section">
        <ContentWrapper>
          <div className="products-pulse-card">
            <div className="products-pulse-card__grid">
              <div>
                <p className="eyebrow eyebrow--gold">Operational health</p>
                <h2 className="products-pulse-card__heading">ME Pulse</h2>
                <span className="products-pulse-card__status">
                  Early access soon
                </span>
              </div>

              <div>
                <p className="products-pulse-card__hook">
                  Most tools ask what you need to do.{' '}
                  <span className="products-pulse-card__hook-accent">
                    ME Pulse asks what must always be true.
                  </span>
                </p>
                <p className="products-pulse-card__body">
                  A weekly fifteen-minute check across the domains that matter,
                  so the things that quietly degrade get caught while they are
                  still small.
                </p>
                <Link
                  href="/contact"
                  className="btn btn--primary products-pulse-card__cta"
                >
                  Join the early access list &rarr;
                </Link>
              </div>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="section--off-white products-pulse-section">
        <ContentWrapper>
          <div className="products-pulse-card">
            <div className="products-pulse-card__grid">
              <div>
                <div className="products-pulse-cover" aria-hidden="true">
                  <div className="products-pulse-cover__stack">
                    <p className="products-pulse-cover__name">PULSE</p>
                    <span className="products-pulse-cover__rule" />
                    <p className="products-pulse-cover__subtitle">
                      What Must Always Be True
                    </p>
                    <p className="products-pulse-cover__tagline">
                      A new philosophy of living and leading
                    </p>
                  </div>
                  <p className="products-pulse-cover__author">Nabeel Mahmood</p>
                </div>
                <p className="eyebrow eyebrow--gold">Leadership practice</p>
                <h2 className="products-pulse-card__heading">
                  PULSE: What Must Always Be True
                </h2>
                <span className="products-pulse-card__status">
                  Coming early 2027
                </span>
              </div>

              <div>
                <p className="products-pulse-card__hook">
                  A new philosophy of living and leading.
                </p>
                <p className="products-pulse-card__body">
                  Leaders rarely fail because they forget a task. They fail
                  because a standard they care about slips, a little each week,
                  for good reasons, until the consequence arrives.
                </p>
                <p className="products-pulse-card__body">
                  PULSE gives that problem a simple weekly practice: name your
                  domains, write the standards that must always be true, check
                  them once a week, and take one action when one turns red.
                </p>
                <p className="products-pulse-card__credit">
                  A short book by Nabeel Mahmood, drawn from 20 years of
                  technology and operations leadership.
                </p>
                <a
                  href={NEWSLETTER_URL}
                  className="btn btn--primary products-pulse-card__cta"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hear about the launch first&nbsp;&rarr;
                </a>
              </div>
            </div>
          </div>
        </ContentWrapper>
      </section>

      <section className="products-closing">
        <ContentWrapper>
          <p className="products-closing__line">
            Two products and a book, one belief:{' '}
            <span className="products-closing__tagline">
              know what is healthy, fix what is not.
            </span>
          </p>
        </ContentWrapper>
      </section>

      <Footer />
    </>
  )
}
