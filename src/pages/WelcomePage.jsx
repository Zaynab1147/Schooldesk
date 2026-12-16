import { useEffect } from 'react'

function WelcomePage({ onEnter }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onEnter()
    }, 3000)

    return () => clearTimeout(timer)
  }, [onEnter])

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-5 text-white">
      <img
        src="/student holding books.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />

      <div className="absolute inset-0 bg-blue-950/60" />

      <section className="relative z-10 max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">
          Welcome to
        </p>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">
          Royal Crest
          <span className="mt-2 block text-blue-200">
            International School
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
          A caring school community where every learner is encouraged to grow,
          discover their strengths, and prepare for the future.
        </p>

        <button
          type="button"
          onClick={onEnter}
          className="mt-9 rounded-xl bg-white px-8 py-4 font-bold text-blue-800 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
        >
          Enter website →
        </button>

        <p className="mt-4 text-sm text-blue-200">
          Your school journey begins here.
        </p>
      </section>
    </main>
  )
}

export default WelcomePage