import { useState } from 'react'

function Admission({ onBack, onSignIn }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showReferenceForm, setShowReferenceForm] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      event.currentTarget.reset()
    }, 1000)
  }

  function handleDemoPayment() {
    window.alert(
      'This is a payment demonstration. No money has been charged.',
    )
  }

  function handleReferenceSubmit(event) {
    event.preventDefault()
    window.alert(
      'Reference received for this demonstration. No payment was verified.',
    )
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-3 text-left"
            aria-label="Return to home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-2xl text-white shadow-sm">
              🎓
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
              onClick={onBack}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              Home
            </button>
            <button
              onClick={onSignIn}
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              Portal sign in
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Admissions hero */}
        <section className="overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-5 py-16 text-white sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
                Admissions
              </p>
              <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Start your child’s journey with Royal Crest
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                We welcome families looking for a supportive learning community.
                Complete an enquiry to learn about enrolment and available
                classes.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-white/10 blur-lg" />
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl">
                <img
                  src="/Celebrating-Student-Success.jpeg"
                  alt="Students celebrating their success"
                  className="h-64 w-full rounded-2xl object-cover sm:h-80"
                />
                <p className="px-3 py-4 text-center text-sm font-medium text-blue-100">
                  Inspiring curious minds and confident learners
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Page introduction */}
        <section className="px-5 pb-8 pt-14 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Join our school community
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Admission application
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Complete the pupil and guardian details below. The school can
              provide guidance about application requirements and next steps.
            </p>
          </div>
        </section>

        {/* Application progress */}
        <section className="px-5 pb-10 sm:px-8">
          <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="grid gap-6 sm:grid-cols-3 sm:gap-4">
              <ProgressStep number="01" title="Application details" active />
              <ProgressStep number="02" title="Payment confirmation" />
              <ProgressStep number="03" title="School follow-up" />
            </div>
          </div>
        </section>

        {/* Process and application form */}
        <section className="px-5 pb-20 sm:px-8">
          <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="mb-6">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                  Application process
                </p>
                <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                  What happens next
                </h2>
                <p className="mt-4 leading-7 text-slate-600">
                  Submit the enquiry form and contact the school to confirm
                  application requirements and payment instructions.
                </p>
              </div>

              <div className="space-y-4">
                <ProcessCard
                  number="01"
                  title="Complete the application details"
                  description="Provide the pupil’s name, class of interest, and parent or guardian contact information."
                />
                <ProcessCard
                  number="02"
                  title="Confirm the application fee"
                  description="The sample fee shown is ₦7,000. Confirm the amount and payment instructions directly with the school."
                />
                <ProcessCard
                  number="03"
                  title="Wait for school follow-up"
                  description="The school can explain any further documents, meetings, or assessments required."
                />
              </div>

              <div className="mt-6 flex gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-blue-700 shadow-sm">
                  ℹ
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Payment demonstration
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    The payment controls on this page are examples only. They
                    do not charge money or confirm a real payment.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-sm font-bold text-white shadow-sm">
                    1
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                      Step one
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold text-slate-950">
                      Pupil and guardian details
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Fields marked with * are required.
                    </p>
                  </div>
                </div>
                <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 sm:inline-flex">
                  Application form
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Pupil full name *"
                  placeholder="Enter the pupil’s full name"
                  className="sm:col-span-2"
                />

                <label className="block text-sm font-semibold text-slate-700">
                  Class applying for *
                  <select
                    name="class"
                    defaultValue=""
                    required
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="" disabled>
                      Choose a class
                    </option>
                    <option>Nursery</option>
                    <option>Primary 1</option>
                    <option>Primary 2</option>
                    <option>Primary 3</option>
                    <option>Primary 4</option>
                    <option>Primary 5</option>
                    <option>Primary 6</option>
                    <option>Secondary</option>
                    <option>Other / Not sure</option>
                  </select>
                </label>

                <FormField
                  label="Parent / guardian name *"
                  placeholder="Enter parent or guardian name"
                />

                <FormField
                  label="Parent email address *"
                  type="email"
                  placeholder="you@example.com"
                />

                <FormField
                  label="Parent phone number *"
                  type="tel"
                  placeholder="Enter phone number"
                />

                {/* Application fee panel */}
                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:col-span-2">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                        Application processing fee
                      </p>
                      <p className="mt-1 text-2xl font-extrabold text-blue-800">
                        ₦7,000.00
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleDemoPayment}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-blue-800"
                    >
                      <span aria-hidden="true">▤</span>
                      Pay ₦7,000
                    </button>
                  </div>

                  <p className="mt-3 text-xs leading-5 text-slate-600">
                    Demo only: this button does not connect to Paystack or
                    process a payment.
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => setShowReferenceForm(!showReferenceForm)}
                    className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
                  >
                    {showReferenceForm
                      ? 'Hide payment reference option'
                      : 'Paid at the bursary or by transfer? Enter a reference'}
                  </button>
                </div>

                {showReferenceForm && (
                  <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
                    Payment reference
                    <input
                      name="paymentReference"
                      type="text"
                      placeholder="Enter the reference provided by the school"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                    <span className="mt-2 block text-xs font-normal text-slate-500">
                      Demo only: entering a reference here does not verify
                      payment.
                    </span>
                  </label>
                )}

                <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Share any questions for the school"
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </label>

                {isSubmitted && (
                  <div
                    role="status"
                    className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800 sm:col-span-2"
                  >
                    <p className="font-bold">
                      Application enquiry submitted successfully!
                    </p>
                    <p className="mt-1">
                      Thank you for contacting Royal Crest International
                      School.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-700/15 transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
                >
                  {isSubmitting
                    ? 'Submitting enquiry…'
                    : 'Submit enquiry →'}
                </button>
              </div>

              <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                The enquiry form is a frontend demonstration. It does not save
                or send information.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-semibold text-slate-700">
            Royal Crest International School
          </p>
          <p>We look forward to hearing from your family.</p>
        </div>
      </footer>
    </div>
  )
}

function FormField({
  label,
  type = 'text',
  placeholder,
  className = '',
}) {
  return (
    <label className={`block text-sm font-semibold text-slate-700 ${className}`}>
      {label}
      <input
        name={label.toLowerCase().replaceAll(' ', '-')}
        type={type}
        placeholder={placeholder}
        required
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}

function ProgressStep({ number, title, active = false }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
          active ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-500'
        }`}
      >
        {number}
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Step {number}
        </p>
        <p className="mt-1 font-bold text-slate-900">{title}</p>
      </div>
    </div>
  )
}

function ProcessCard({ number, title, description }) {
  return (
    <article className="group rounded-2xl border border-slate-200 border-l-4 border-l-blue-700 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
          {number}
        </span>
        <div>
          <h3 className="font-bold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {description}
          </p>
        </div>
      </div>
    </article>
  )
}

export default Admission