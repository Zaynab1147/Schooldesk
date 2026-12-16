import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'

const schoolImages = [
  '/back to school.webp',
  '/student holding books.webp',
  '/children image.jpg',
  '/Celebrating-Student-Success.jpeg',
  '/schoolimage.jpg',
]

function LandingPage({ onSignIn, onAbout, onAdmissions, onContact }) {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const imageTimer = setInterval(() => {
      setCurrentImage((current) => (current + 1) % schoolImages.length)
    }, 4000)

    return () => clearInterval(imageTimer)
  }, [])

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex shrink-0 items-center gap-3 text-left"
            aria-label="Royal Crest home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-xl text-white shadow-sm">
              <FontAwesomeIcon
                icon={faBook}
                style={{ color: 'rgb(116, 192, 252)' }}
              />
            </span>

            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-slate-950 sm:text-base">
                ROYAL CREST
              </span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[0.18em] text-blue-700 sm:text-xs">
                INTERNATIONAL SCHOOL
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 rounded-full bg-slate-50 p-1 md:flex">
            <a
              href="#home"
              className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Home
            </a>

            <button
              onClick={onAbout}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue-700"
            >
              About
            </button>

            <button
              onClick={onAdmissions}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue-700"
            >
              Admission
            </button>

            <button
              onClick={onContact}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue-700"
            >
              Contact
            </button>
          </div>

          <button
            onClick={onSignIn}
            className="shrink-0 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-700 hover:bg-blue-700 hover:text-white hover:shadow-lg"
          >
            Portal sign in
          </button>
        </nav>
      </header>

      <main>
        <section
          id="home"
          className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-sky-50"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                A school community built for growth
              </div>

              <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Every learner deserves a
                <span className="text-blue-700"> brighter future.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Welcome to Royal Crest International School. We bring students,
                families, and educators together through supportive learning
                and clear communication.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={onAdmissions}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
                >
                  Apply for admission <span aria-hidden="true">→</span>
                </button>

                <button
                  onClick={onSignIn}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800"
                >
                  Portal sign in
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
                <span>
                  <span className="mr-2 text-blue-700">✓</span>
                  Student focused
                </span>
                <span>
                  <span className="mr-2 text-blue-700">✓</span>
                  Family connected
                </span>
                <span>
                  <span className="mr-2 text-blue-700">✓</span>
                  Learning for life
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-200/60 to-sky-100/50 blur-xl" />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white p-5 shadow-2xl shadow-blue-950/10 sm:p-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    Welcome to
                  </p>
                  <h2 className="mt-1 font-bold text-slate-950">
                    Royal Crest International School
                  </h2>
                </div>

                <img
                  key={schoolImages[currentImage]}
                  src={schoolImages[currentImage]}
                  alt="Students and school life at Royal Crest International School"
                  className="mt-5 h-48 w-full rounded-2xl object-cover transition-opacity duration-500 sm:h-56"
                />

                <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-600 p-6 text-white">
                  <p className="text-sm font-medium text-blue-100">
                    Growing with knowledge
                  </p>
                  <p className="mt-2 text-2xl font-bold">
                    Learning today. Leading tomorrow.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-blue-100">
                    A welcoming environment where every student is encouraged
                    to learn, contribute, and thrive.
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <InfoTile
                    title="Quality learning"
                    text="Build knowledge and curiosity"
                  />
                  <InfoTile
                    title="Personal growth"
                    text="Develop confidence and character"
                  />
                  <InfoTile
                    title="Strong community"
                    text="Learn together and support one another"
                  />
                  <InfoTile
                    title="Bright potential"
                    text="Encourage every learner to flourish"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="learning" className="px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                The Royal Crest experience
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                A strong foundation for every learner
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                We aim to create a positive school experience where students
                can discover their strengths and prepare for the future.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <FeatureCard
                title="Meaningful learning"
                description="Encouraging curiosity, understanding, and a lifelong love of learning."
              />
              <FeatureCard
                title="Whole student growth"
                description="Supporting academic progress, confidence, responsibility, and character."
              />
              <FeatureCard
                title="Family partnership"
                description="Building positive connections between students, families, and educators."
              />
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-5 py-20 sm:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                About our school
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                A caring community with high hopes for every student
              </h2>
            </div>

            <div>
              <p className="leading-8 text-slate-600">
                At Royal Crest International School, we believe each learner
                deserves encouragement, guidance, and the opportunity to reach
                their potential. Our school community values respect, curiosity,
                responsibility, and partnership with families.
              </p>
              <button
                onClick={onAbout}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:gap-3 hover:text-blue-900"
              >
                Discover our school <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-blue-700 px-7 py-10 text-white shadow-xl shadow-blue-900/10 sm:px-12 sm:py-12 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
                Royal Crest International School
              </p>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                We look forward to welcoming you
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-blue-100">
                Learn more about our school or explore the admissions process.
              </p>
            </div>

            <button
              onClick={onAdmissions}
              className="shrink-0 rounded-xl bg-white px-6 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
            >
              Apply for admission →
            </button>
          </div>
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
                href="mailto:info@schooldeskinternationalschool.ng"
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
              onClick={onSignIn}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-blue-200"
            >
              Portal sign in
            </button>
            <button
              onClick={onAdmissions}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-blue-200"
            >
              Apply for admission
            </button>
            <button
              onClick={onContact}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-blue-200"
            >
              Contact the school
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

function InfoTile({ title, text }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4">
      <p className="text-sm font-bold text-slate-900">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{text}</p>
    </div>
  )
}

function FeatureCard({ title, description }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5">
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  )
}

export default LandingPage