'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { PULSE_FORM_ID, PULSE_NEWSLETTER_URL } from '@/content/pulse'

const FORM_ACTION = `https://formspree.io/f/${PULSE_FORM_ID}`
const SUBJECT_NOTIFY = 'PULSE book: tell me when it is out'
const SUBJECT_SIGNED = 'PULSE book: signed copy'
const INTEREST_NOTIFY = 'Tell me when it is out'
const INTEREST_SIGNED = 'I would like a signed copy'

function SuccessCheck() {
  return (
    <svg
      className="pulse-page__check"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

export default function PulseInterestForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle',
  )
  const headingRef = useRef<HTMLHeadingElement>(null)
  const sendingRef = useRef(false)

  useEffect(() => {
    if (status === 'success') {
      headingRef.current?.focus()
    }
  }, [status])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sendingRef.current) {
      return
    }

    const form = event.currentTarget
    const data = new FormData(form)
    const interest = String(data.get('interest') ?? '')
    data.set(
      '_subject',
      interest === INTEREST_SIGNED ? SUBJECT_SIGNED : SUBJECT_NOTIFY,
    )

    sendingRef.current = true
    setStatus('sending')

    try {
      const response = await fetch(FORM_ACTION, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Form submission failed')
      }

      setStatus('success')
    } catch {
      sendingRef.current = false
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="pulse-page__form-card">
        <SuccessCheck />
        <h2
          ref={headingRef}
          className="pulse-page__form-heading"
          tabIndex={-1}
        >
          Thank you. You are on the list.
        </h2>
        <p className="pulse-page__success-body">
          We will email you when PULSE is out. If you asked for a signed copy,
          we will write to you about that too.
        </p>
        <p className="pulse-page__success-wait">
          While you wait:{' '}
          <a
            href={PULSE_NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            read the newsletter on LinkedIn
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <div className="pulse-page__form-card">
      <h2 className="pulse-page__form-heading">Be first to hear</h2>
      <p className="pulse-page__form-lead">
        No payment now. Just your name and email.
      </p>

      <form
        action={FORM_ACTION}
        method="POST"
        onSubmit={handleSubmit}
        className="contact-form"
      >
        <input type="hidden" name="_subject" value={SUBJECT_NOTIFY} />

        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="pulse-gotcha">Leave this field empty</label>
          <input
            type="text"
            id="pulse-gotcha"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-form__group">
          <label htmlFor="pulse-name" className="contact-form__label">
            Your name
          </label>
          <input
            type="text"
            id="pulse-name"
            name="name"
            className="contact-form__input"
            placeholder="Your full name"
            autoComplete="name"
            required
          />
        </div>

        <div className="contact-form__group">
          <label htmlFor="pulse-email" className="contact-form__label">
            Email address
          </label>
          <input
            type="email"
            id="pulse-email"
            name="email"
            className="contact-form__input"
            placeholder="your@email.com"
            autoComplete="email"
            required
          />
        </div>

        <fieldset className="pulse-page__choices">
          <legend className="contact-form__label">What would you like?</legend>
          <label className="pulse-page__choice">
            <input
              type="radio"
              name="interest"
              value={INTEREST_NOTIFY}
              defaultChecked
            />
            <span>{INTEREST_NOTIFY}</span>
          </label>
          <label className="pulse-page__choice">
            <input type="radio" name="interest" value={INTEREST_SIGNED} />
            <span>{INTEREST_SIGNED}</span>
          </label>
        </fieldset>

        <label className="pulse-page__consent">
          <input type="checkbox" name="consent" value="Yes" required />
          <span>
            Yes, email me about PULSE. I can opt out at any time. See the{' '}
            <Link
              href="/privacy"
              onClick={(event) => event.stopPropagation()}
            >
              privacy policy
            </Link>
            .
          </span>
        </label>

        {status === 'error' ? (
          <p className="pulse-page__error" role="alert">
            Sorry, that did not go through. Please try again, or email
            nabeel@mindful-engagement.com.
          </p>
        ) : null}

        <button
          type="submit"
          className="btn btn--gold-cta pulse-page__submit"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending' : 'Keep me posted'}
        </button>
      </form>
    </div>
  )
}
