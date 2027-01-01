import type { Metadata } from 'next'
import ContentWrapper from '@/components/ContentWrapper'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import PulseInterestForm from './PulseInterestForm'

const pageTitle = 'PULSE: What Must Always Be True | Mindful Engagement'
const pageDescription =
  'A book by Nabeel Mahmood. Coming early 2027. Leave your name and we will tell you when it is out.'
const pageUrl = 'https://www.mindful-engagement.com/pulse'
const coverUrl = 'https://www.mindful-engagement.com/images/pulse-cover.jpg'

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    images: [coverUrl],
  },
}

export default function PulsePage() {
  return (
    <>
      <Nav />

      <section className="pulse-page">
        <ContentWrapper>
          <div className="pulse-page__grid">
            <div className="pulse-page__cover">
              <img
                src="/images/pulse-cover.jpg"
                alt="Cover of PULSE: What Must Always Be True, by Nabeel Mahmood"
                className="pulse-page__cover-image"
                width={800}
                height={1200}
              />
            </div>

            <div className="pulse-page__intro">
              <p className="eyebrow eyebrow--light-gold pulse-page__eyebrow">
                The book | Early 2027
              </p>
              <h1 className="pulse-page__heading">
                Your reports are green.
                <br />
                Your checklist is done.
                <br />
                So why does something feel wrong?
              </h1>
              <div className="pulse-page__text">
                <p className="pulse-page__lede pulse-page__lede--wide">
                  PULSE gives you the missing practice. Name the few domains
                  that matter. Write your standards as truths, not goals. Check
                  them in a fifteen-minute weekly Pulse Review.
                </p>
                <p className="pulse-page__lede pulse-page__lede--phone">
                  PULSE gives you the missing practice: a fifteen-minute weekly
                  Pulse Review.
                </p>
                <p className="pulse-page__promise">
                  Read it in an evening. Use it on Monday.
                </p>
              </div>
            </div>

            <div className="pulse-page__form">
              <PulseInterestForm />
            </div>
          </div>
        </ContentWrapper>
      </section>

      <Footer />
    </>
  )
}
