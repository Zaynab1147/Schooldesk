import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBook,
  faEnvelope,
  faPhone,
} from '@fortawesome/free-solid-svg-icons'

function ContactPage({ onBack, onSignIn }) {
  const [messageSent, setMessageSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setMessageSent(true)
  }

  return (
    <div className="min-h-screen bg-white text-slate-700">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-3 text-left"
            aria-label="Return to home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-xl text-white">
              <FontAwesomeIcon
                icon={faBook}
                style={{ color: 'rgb(116, 192, 252)' }}
              />
            </span>

            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-slate-950">
                ROYAL CREST
              </span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[0.18em] text-blue-700">
                INTERNATIONAL SCHOOL
              </span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Home
            </button>
            <button
              type="button"
              onClick={onSignIn}
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Portal sign in
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="bg-blue-700 px-5 py-16 text-white sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Contact us
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
              We’re here to help
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">
              Contact Royal Crest International School with questions about
              our school, admissions, or the family portal.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Get in touch
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-950">
              How can we assist you?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Send us a message or contact the school using the details below.
            </p>

            <div className="mt-8 space-y-4">
              <ContactInfo
                icon={faBook}
                title="Visit the school"
                text="14 School Road, Ilorin, Kwara State"
              />
              <ContactInfo
                icon={faPhone}
                title="Call the school"
                text={
                  <a href="tel:08104361429" className="hover:text-blue-700">
                    08104361429
                  </a>
                }
              />
              <ContactInfo
                icon={faEnvelope}
                title="Email"
                text={
                  <a
                    href="mailto:info@Royalcrestinternationalschool.ng"
                    className="break-all hover:text-blue-700"
                  >
                    info@Royalcrestinternationalschool.ng
                  </a>
                }
              />
              <p className="px-1 text-sm leading-6 text-slate-600">
                <span className="font-semibold text-slate-800">
                  Office hours:
                </span>{' '}
                Monday to Friday, 8:00 am to 4:00 pm
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            onChange={() => setMessageSent(false)}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8"
          >
            <h2 className="text-xl font-bold text-slate-950">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Please complete the required fields.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField label="Your name" name="name" placeholder="Enter your name" />
              <FormField
                label="Email address"
                name="email"
                type="email"
                placeholder="you@example.com"
              />
              <FormField
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
              />

              <label className="block text-sm font-medium text-slate-700">
                What is your message about?
                <select
                  name="topic"
                  defaultValue=""
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option value="Admissions">Admissions</option>
                  <option value="School information">School information</option>
                  <option value="Parent or student portal">
                    Parent or student portal
                  </option>
                  <option value="Other question">Other question</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                Message
                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Write your message here"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <button
                type="submit"
                className="rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800 sm:col-span-2"
              >
                Send message
              </button>
            </div>

            {messageSent && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
              >
                Thank you for contacting Royal Crest International School.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="bg-blue-700 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-bold">
              Royal Crest International School
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              14 School Road, Ilorin, Kwara State
            </p>
          </div>

          <div className="space-y-2 text-sm text-blue-100">
            <p>
              <span className="font-semibold text-white">Phone:</span>{' '}
              <a href="tel:08104361429" className="hover:underline">
                08104361429
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">Email:</span>{' '}
              <a
                href="mailto:info@Royalcrestinternationalschool.ng"
                className="break-all hover:underline"
              >
                info@Royalcrestinternationalschool.ng
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">Office hours:</span>{' '}
              Monday to Friday, 8:00 am to 4:00 pm
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 text-sm">
            <button
              type="button"
              onClick={onSignIn}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-blue-200"
            >
              Portal sign in
            </button>
            <button
              type="button"
              onClick={onBack}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-blue-200"
            >
              Return to home
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FormField({ label, name, type = 'text', placeholder }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}

function ContactInfo({ icon, title, text }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 p-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <FontAwesomeIcon icon={icon} aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </article>
  )
}

export default ContactPage