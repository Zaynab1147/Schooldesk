function ContactPage({ onBack, onSignIn }) {
  function handleSubmit(event) {
    event.preventDefault()
    window.alert('Thank you for contacting Royal Crest International School.')
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-3 text-left"
            aria-label="Return to home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-2xl text-white">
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
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Home
            </button>
            <button
              onClick={onSignIn}
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Portal sign in
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-5 py-16 text-white sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Contact us
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
              We’re here to help
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">
              Contact Royal Crest International School with questions about our
              school, admissions, or the family portal.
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
              Send a message using the form. In this frontend demonstration,
              the form displays a confirmation but does not deliver or store
              messages.
            </p>

            <div className="mt-8 space-y-4">
              <ContactInfo
                icon="🏫"
                title="Visit the school"
                text="Contact the school office for directions and visiting hours."
              />
              <ContactInfo
                icon="📞"
                title="Call the school"
                text="Add the school’s official phone number here."
              />
              <ContactInfo
                icon="✉️"
                title="Email"
                text="Add the school’s official email address here."
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8"
          >
            <h2 className="text-xl font-bold text-slate-950">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Fields marked below are required.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField label="Your name" placeholder="Enter your name" />
              <FormField
                label="Email address"
                type="email"
                placeholder="you@example.com"
              />
              <FormField
                label="Phone number"
                type="tel"
                placeholder="Enter your phone number"
              />

              <label className="block text-sm font-medium text-slate-700">
                What is your message about?
                <select
                  defaultValue=""
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option>Admissions</option>
                  <option>School information</option>
                  <option>Parent or student portal</option>
                  <option>Other question</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                Message
                <textarea
                  required
                  rows="5"
                  placeholder="Write your message here"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <button
                type="submit"
                className="rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800 sm:col-span-2"
              >
                Send message
              </button>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Demonstration form only. Your message is not sent or saved.
            </p>
          </form>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-semibold text-slate-700">
            Royal Crest International School
          </p>
          <button onClick={onBack} className="text-left hover:text-blue-700">
            Return to home
          </button>
        </div>
      </footer>
    </div>
  )
}

function FormField({ label, type = 'text', placeholder }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        type={type}
        placeholder={placeholder}
        required
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}

function ContactInfo({ icon, title, text }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 p-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
        {icon}
      </span>
      <div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </article>
  )
}

export default ContactPage