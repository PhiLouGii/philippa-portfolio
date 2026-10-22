
import { useState, type FormEvent } from 'react'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'
import PortfolioWindow from './PortfolioWindow'
import './ContactWindow.css'

type ContactWindowProps = {
  onClose: () => void
}

type SubmissionStatus = 'idle' | 'sending' | 'success' | 'error'

export default function ContactWindow({ onClose }: ContactWindowProps) {
  const [status, setStatus] = useState<SubmissionStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('https://formspree.io/f/xaeewyyj', {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        const result = await response.json().catch(() => null)
        const message =
          result?.errors?.map((item: { message: string }) => item.message).join(' ') ||
          'Your message could not be sent. Please try again.'
        throw new Error(message)
      }

      form.reset()
      setStatus('success')
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      )
      setStatus('error')
    }
  }

  return (
    <PortfolioWindow
      title="Get in Touch"
      onClose={onClose}
      className="contact-window"
    >
      <div className="contact-content">
        <div className="contact-heading">
          <span className="contact-eyebrow">MY INBOX IS OPEN</span>
          <h2>Let's talk.</h2>
          <p>
            Have a question, want to work together, or just want to say hello?
            I'd love to hear from you!
          </p>
        </div>

        {status === 'success' ? (
          <div className="contact-feedback contact-success" role="status">
            <CheckCircle2 size={25} />
            <div>
              <strong>Message sent!</strong>
              <p>Thanks for reaching out. Your message has been submitted.</p>
            </div>
            <button
              type="button"
              className="contact-secondary-button"
              onClick={() => setStatus('idle')}
            >
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="What should I call you?"
                autoComplete="name"
                maxLength={100}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={254}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                maxLength={150}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                rows={4}
                maxLength={5000}
                required
              />
            </div>

            <input
              type="text"
              name="_gotcha"
              className="contact-honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {status === 'error' && (
              <div className="contact-feedback contact-error" role="alert">
                <AlertCircle size={20} />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              className="contact-submit"
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
              <Send size={16} />
            </button>
          </form>
        )}
        <p className="contact-footnote">Made with care, sent with good intentions.</p>
      </div>
    </PortfolioWindow>
  )
}
