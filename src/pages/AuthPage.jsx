import Brand from '../components/Brand'

function AuthPage({
  title,
  subtitle,
  buttonText,
  onSubmit,
  onBack,
  children,
  switchText,
  switchAction,
  onSwitch,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-7 shadow-lg shadow-slate-200/70 sm:p-9">
        <button onClick={onBack} className="mb-8 text-sm font-semibold text-blue-700 hover:text-blue-900">
          ← Back to home
        </button>
        <Brand />
        <h1 className="mt-8 text-2xl font-bold text-slate-950">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>

        <form onSubmit={onSubmit} className="mt-7 space-y-5">
          {children}
          <button className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
            {buttonText}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {switchText}{' '}
          <button onClick={onSwitch} className="font-semibold text-blue-700 hover:underline">
            {switchAction}
          </button>
        </p>
        <p className="mt-5 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
          Demo only: this form does not create or save a real account.
        </p>
      </section>
    </main>
  )
}

export default AuthPage