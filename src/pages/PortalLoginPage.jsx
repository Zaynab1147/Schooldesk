function PortalLoginPage({ onBack, onSubmit, onAdmissions }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(event)
  }

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* School welcome panel */}
      <section className="relative flex min-h-[360px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-6 py-7 text-white sm:px-10 lg:min-h-screen lg:px-14 lg:py-10">
        <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">
              🎓
            </span>
            <div>
              <p className="font-extrabold tracking-wide">ROYAL CREST</p>
              <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-blue-200">
                INTERNATIONAL SCHOOL
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            ← Back to website
          </button>
        </div>

        <div className="relative mt-14 max-w-xl lg:mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            School portal
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
            Your school, all in one place.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-8 text-blue-100 sm:text-lg">
            Sign in to access the school portal. Parents, students, and staff
            can use the login details provided by the school.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-sm text-blue-100">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
              Fee information
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
              School updates
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
              Student records
            </span>
          </div>
        </div>

        <p className="relative mt-10 text-xs text-blue-200">
          Royal Crest International School
        </p>
      </section>

      {/* Sign-in form */}
      <section className="flex items-center justify-center px-6 py-14 sm:px-10 lg:min-h-screen lg:px-14">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              🔐
            </span>
            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
              Secure access
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Portal sign in
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Use the login ID and password or PIN assigned to you by the
              school.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-semibold text-slate-700">
              Login ID
              <input
                name="loginId"
                type="text"
                autoComplete="username"
                placeholder="Enter your school login ID"
                required
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Password or PIN
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password or PIN"
                required
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white shadow-lg shadow-blue-700/15 transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              Sign in to portal <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between gap-4 text-sm">
            <button
              type="button"
              className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
            >
              Forgot password?
            </button>

            <button
              type="button"
              onClick={onAdmissions}
              className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
            >
              Apply for admission →
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              Need help signing in?
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Please contact the school office to get or reset your portal
              login details.
            </p>
          </div>

        
        </div>
      </section>
    </main>
  )
}

export default PortalLoginPage