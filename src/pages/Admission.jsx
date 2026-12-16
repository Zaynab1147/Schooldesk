import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'

const APPLICATION_FEE = 7000
const PAYSTACK_PUBLIC_KEY = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY

let paystackScriptPromise

function Admission({ onBack, onSignIn }) {
  const [step, setStep] = useState(1)
  const [receipt, setReceipt] = useState(null)
  const [applicationSubmitted, setApplicationSubmitted] = useState(false)
  const [isStartingPayment, setIsStartingPayment] = useState(false)
  const [paymentError, setPaymentError] = useState('')

  async function handleDetailsSubmit(event) {
    event.preventDefault()
    setPaymentError('')
    setIsStartingPayment(true)

    try {
      const formData = new FormData(event.currentTarget)
      const email = formData.get('guardianEmail')

      if (!PAYSTACK_PUBLIC_KEY || typeof email !== 'string') {
        throw new Error(
          'Online payment is temporarily unavailable. Please try again later or contact the Admissions Office.',
        )
      }

      await loadPaystackScript()

      if (!window.PaystackPop) {
        throw new Error(
          'We could not open the payment page. Please try again shortly.',
        )
      }

      const checkout = window.PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY,
        email,
        amount: APPLICATION_FEE * 100,
        currency: 'NGN',
        ref: `RCIS-${crypto.randomUUID()}`,
        callback: (response) => {
          if (!response?.reference) {
            setPaymentError(
              'We could not confirm your payment reference. Please contact the Admissions Office.',
            )
          } else {
            setReceipt({
              reference: response.reference,
              amount: APPLICATION_FEE,
              method: 'Paystack',
              date: new Date().toLocaleString(),
            })
            setStep(2)
          }

          setIsStartingPayment(false)
        },
        onClose: () => setIsStartingPayment(false),
      })

      checkout.openIframe()
    } catch (error) {
      setPaymentError(
        error.message ||
          'We could not start your payment. Please try again shortly.',
      )
      setIsStartingPayment(false)
    }
  }

  function handleApplicationSubmit(event) {
    event.preventDefault()
    setApplicationSubmitted(true)
  }

  function printReceipt() {
    window.print()
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-3 text-left"
            aria-label="Return to home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-xl text-white shadow-sm">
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
              onClick={onBack}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Home
            </button>

            <button
              onClick={onSignIn}
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Portal sign in
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="overflow-hidden bg-gradient-to-br from-blue-700 via-blue-700 to-blue-800 px-5 py-16 text-white sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
                Admissions
              </p>

              <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Begin your child’s journey with Royal Crest
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                We welcome families seeking a supportive learning community.
                Complete an application to begin the admissions process.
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

        <section className="px-5 pb-8 pt-14 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Join our school community
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Admission application
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Complete the application in two steps: provide the pupil and
              guardian details, then complete the pupil’s biodata.
            </p>
          </div>
        </section>

        <section className="px-5 pb-8 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-7">
            <ProgressStep
              number="01"
              title="Pupil details and application fee"
              active={step === 1}
              complete={step === 2}
            />

            <ProgressStep
              number="02"
              title="Pupil biodata and application"
              active={step === 2}
              complete={applicationSubmitted}
            />
          </div>
        </section>

        {step === 1 && (
          <section className="px-5 pb-20 sm:px-8">
            <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                  Application process
                </p>

                <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                  Begin your application
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  Enter the pupil and guardian details, then pay the application
                  fee to continue to the full application form.
                </p>

                <div className="mt-7 space-y-4">
                  <ProcessCard
                    number="01"
                    title="Enter applicant details"
                    description="Provide the pupil’s name, class of interest, and guardian contact information."
                  />

                  <ProcessCard
                    number="02"
                    title="Pay the application fee"
                    description="Complete the application fee payment through Paystack."
                  />

                  <ProcessCard
                    number="03"
                    title="Complete the application"
                    description="Continue with the pupil’s biodata and remaining application details."
                  />
                </div>
              </div>

              <form
                onSubmit={handleDetailsSubmit}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
              >
                <StepHeading
                  number="1"
                  eyebrow="Step one"
                  title="Pupil and guardian details"
                  subtitle="Fields marked with * are required."
                />

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Pupil full name *"
                    name="pupilName"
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
                    name="guardianName"
                    placeholder="Enter parent or guardian name"
                  />

                  <FormField
                    label="Parent email address *"
                    name="guardianEmail"
                    type="email"
                    placeholder="you@example.com"
                  />

                  <FormField
                    label="Parent phone number *"
                    name="guardianPhone"
                    type="tel"
                    placeholder="Enter phone number"
                  />

                  <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:col-span-2">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                          Application processing fee
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-blue-700">
                          ₦{APPLICATION_FEE.toLocaleString()}.00
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={isStartingPayment}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-4 font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60"
                      >
                        {isStartingPayment
                          ? 'Opening secure payment…'
                          : 'Pay ₦7,000 securely →'}
                      </button>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-slate-600">
                      You’ll continue to Paystack to complete your payment.
                    </p>

                    {paymentError && (
                      <p
                        role="alert"
                        className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700"
                      >
                        {paymentError}
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </section>
        )}

        {step === 2 && !applicationSubmitted && (
          <section className="px-5 pb-20 sm:px-8">
            <div className="mx-auto max-w-4xl space-y-6">
              {receipt && <Receipt receipt={receipt} onPrint={printReceipt} />}

              <form
                onSubmit={handleApplicationSubmit}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
              >
                <StepHeading
                  number="2"
                  eyebrow="Step two"
                  title="Pupil biodata and application form"
                  subtitle="Complete the remaining details for the application."
                />

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Pupil’s full name *"
                    name="fullName"
                    placeholder="Enter the pupil’s full name"
                    className="sm:col-span-2"
                  />

                  <FormField
                    label="Date of birth"
                    name="dateOfBirth"
                    type="date"
                  />

                  <label className="block text-sm font-semibold text-slate-700">
                    Gender
                    <select
                      name="gender"
                      defaultValue=""
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="" disabled>
                        Select gender
                      </option>
                      <option>Female</option>
                      <option>Male</option>
                      <option>Prefer not to say</option>
                    </select>
                  </label>

                  <FormField
                    label="State of origin"
                    name="stateOfOrigin"
                    placeholder="For example, Lagos"
                  />

                  <FormField
                    label="Previous school attended"
                    name="previousSchool"
                    placeholder="Enter previous school, if any"
                  />

                  <FormField
                    label="Residential address *"
                    name="address"
                    placeholder="Enter residential address"
                    className="sm:col-span-2"
                  />

                  <label className="block text-sm font-semibold text-slate-700">
                    Relationship to pupil *
                    <select
                      name="relationship"
                      defaultValue=""
                      required
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="" disabled>
                        Choose relationship
                      </option>
                      <option>Mother</option>
                      <option>Father</option>
                      <option>Guardian</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <FormField
                    label="Emergency contact number *"
                    name="emergencyPhone"
                    type="tel"
                    placeholder="Enter emergency phone number"
                  />

                  <label className="flex items-start gap-3 text-sm leading-6 text-slate-600 sm:col-span-2">
                    <input
                      type="checkbox"
                      required
                      className="mt-1 h-4 w-4 accent-blue-700"
                    />
                    <span>
                      I confirm that the information provided is accurate.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-800 sm:col-span-2"
                  >
                    Complete application →
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {applicationSubmitted && (
          <section className="px-5 pb-20 sm:px-8">
            <div className="mx-auto max-w-3xl rounded-3xl border border-green-200 bg-white p-8 text-center shadow-lg">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
                ✓
              </span>

              <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-green-700">
                Royal Crest International School
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-950">
                Application form completed
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Thank you for completing the admission application. Please keep
                your application fee payment reference for your records.
              </p>

              {receipt && (
                <p className="mt-4 text-sm font-semibold text-slate-700">
                  Payment reference: {receipt.reference}
                </p>
              )}

              <p className="mt-3 text-sm text-slate-600">
                For assistance, please contact the Royal Crest Admissions
                Office.
              </p>

              <button
                onClick={onBack}
                className="mt-6 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Return to home
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-semibold text-slate-700">
            Royal Crest International School
          </p>
          <p>We look forward to welcoming your family.</p>
        </div>
      </footer>
    </div>
  )
}

function loadPaystackScript() {
  if (window.PaystackPop) return Promise.resolve()

  if (!paystackScriptPromise) {
    paystackScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://js.paystack.co/v1/inline.js'
      script.async = true
      script.onload = resolve

      script.onerror = () => {
        paystackScriptPromise = undefined
        script.remove()
        reject(
          new Error(
            'We could not open the payment page. Please try again shortly.',
          ),
        )
      }

      document.head.appendChild(script)
    })
  }

  return paystackScriptPromise
}

function Receipt({ receipt, onPrint }) {
  return (
    <section className="rounded-3xl border border-green-200 bg-white p-6 shadow-lg shadow-green-900/5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-700">
            ✓
          </span>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-700">
              Admissions payment
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-950">
              Application fee receipt
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onPrint}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Print receipt
        </button>
      </div>

      <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
        <ReceiptItem
          label="School"
          value="Royal Crest International School"
        />
        <ReceiptItem
          label="Amount"
          value={`₦${receipt.amount.toLocaleString()}.00`}
        />
        <ReceiptItem label="Payment method" value={receipt.method} />
        <ReceiptItem label="Date" value={receipt.date} />
        <ReceiptItem
          label="Payment reference"
          value={receipt.reference}
          className="sm:col-span-2"
        />
      </div>

      <p className="mt-5 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
        Please keep this receipt and payment reference for your admissions
        records.
      </p>
    </section>
  )
}

function ReceiptItem({ label, value, className = '' }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-1 break-words font-semibold text-slate-900">{value}</p>
    </div>
  )
}

function StepHeading({ number, eyebrow, title, subtitle }) {
  return (
    <div className="flex items-start gap-4 border-b border-slate-100 pb-6">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-sm font-bold text-white shadow-sm">
        {number}
      </span>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
          {eyebrow}
        </p>
        <h3 className="mt-1 text-xl font-extrabold text-slate-950">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
      </div>
    </div>
  )
}

function FormField({
  label,
  name,
  type = 'text',
  placeholder,
  className = '',
}) {
  return (
    <label className={`block text-sm font-semibold text-slate-700 ${className}`}>
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={label.includes('*')}
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}

function ProgressStep({ number, title, active = false, complete = false }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
          complete
            ? 'bg-green-600 text-white'
            : active
              ? 'bg-blue-700 text-white'
              : 'bg-slate-100 text-slate-500'
        }`}
      >
        {complete ? '✓' : number}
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
    <article className="rounded-2xl border border-slate-200 border-l-4 border-l-blue-700 bg-white p-5 shadow-sm transition hover:shadow-md">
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