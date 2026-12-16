import { useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'

function WelcomePage({ onEnter }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onEnter()
    }, 3000)

    return () => clearTimeout(timer)
  }, [onEnter])

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-blue-900 px-5 text-white">
      <img
        src="/student holding books.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-blue-950/70"
      />

      <section className="relative z-10 max-w-3xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-3xl shadow-lg ring-1 ring-white/20">
          <FontAwesomeIcon
            icon={faBook}
            style={{ color: 'rgb(116, 192, 252)' }}
            aria-hidden="true"
          />
        </span>

        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.25em] text-blue-100">
          Welcome to
        </p>

        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">
          Royal Crest
          <span className="mt-2 block text-blue-100">
            International School
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
          A caring school community where every learner is encouraged to grow,
          discover their strengths, and prepare for the future.
        </p>

        <button
          type="button"
          onClick={onEnter}
          className="mt-9 rounded-xl bg-white px-8 py-4 font-bold text-blue-900 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Enter website <span aria-hidden="true">→</span>
        </button>

        <p className="mt-4 text-sm text-blue-100">
          Your school journey begins here.
        </p>
      </section>
    </main>
  )
}

export default WelcomePage