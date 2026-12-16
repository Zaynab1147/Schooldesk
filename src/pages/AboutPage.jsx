import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'

const schoolImages = [
  '/schoolimage3.jpg',
  '/schoolimage.jpg',
  '/schoolimage2.jpg',
  '/Celebrating-Student-Success.jpeg',
]

function AboutPage({ onBack, onAdmissions }) {
  const [currentImage, setCurrentImage] = useState(0)

  function showNextImage() {
    setCurrentImage((current) => (current + 1) % schoolImages.length)
  }

  function showPreviousImage() {
    setCurrentImage(
      (current) => (current - 1 + schoolImages.length) % schoolImages.length,
    )
  }

  return (
    <div className="min-h-screen bg-white text-slate-700">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-3 text-left"
            aria-label="Return to home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900 text-xl text-white shadow-sm">
              <FontAwesomeIcon
                icon={faBook}
                style={{ color: 'rgb(116, 192, 252)' }}
              />
            </span>

            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-slate-950 sm:text-base">
                ROYAL CREST
              </span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[0.18em] text-blue-900 sm:text-xs">
                INTERNATIONAL SCHOOL
              </span>
            </span>
          </button>

          <button
            onClick={onBack}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-900 hover:bg-blue-50 hover:text-blue-900"
          >
            ← Back to home
          </button>
        </nav>
      </header>

      <main>
        {/* Introduction and school photo carousel */}
        <section className="relative isolate overflow-hidden bg-blue-700 text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                About our school
              </p>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Royal Crest International School
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">
                A welcoming learning community committed to helping pupils
                build knowledge, confidence, good character, and the skills to
                prepare for the future.
              </p>

              <button
                onClick={onAdmissions}
                className="mt-9 rounded-xl bg-white px-6 py-4 font-semibold text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Join our school →
              </button>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-white/10 blur-lg" />

              <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
                <img
                  src={schoolImages[currentImage]}
                  alt="Students and learning at Royal Crest International School"
                  className="h-72 w-full object-cover sm:h-96"
                />

                <button
                  type="button"
                  onClick={showPreviousImage}
                  aria-label="Show previous photo"
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-blue-900 shadow transition hover:bg-white"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={showNextImage}
                  aria-label="Show next photo"
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-blue-900 shadow transition hover:bg-white"
                >
                  ›
                </button>

                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                  {schoolImages.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Show photo ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        currentImage === index
                          ? 'w-7 bg-white'
                          : 'w-2.5 bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* School profile */}
        <section className="px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our school
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                A strong foundation for a bright future
              </h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-slate-600">
              <p>
                Royal Crest International School is a learning community in
                Ilorin, Kwara State. The school is committed to providing pupils
                with a supportive environment where they can develop
                academically, socially, and personally.
              </p>
              <p>
                Our approach brings pupils, families, and educators together.
                We value curiosity, respect, responsibility, and steady
                progress, and encourage every pupil to take pride in their
                learning and growth.
              </p>
            </div>
          </div>
        </section>

        {/* Class levels */}
        <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our programmes
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Learning at every stage
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Our school provides learning opportunities across nursery,
                primary, and secondary levels.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <ProgrammeCard
                title="Nursery"
                description="A caring start that supports early learning, curiosity, communication, and social development."
              />
              <ProgrammeCard
                title="Primary"
                description="A strong foundation in core subjects, positive learning habits, confidence, and personal responsibility."
              />
              <ProgrammeCard
                title="Secondary"
                description="Continued academic development and preparation for further education and future opportunities."
              />
            </div>
          </div>
        </section>

        {/* School values */}
        <section className="px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                What guides us
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Values that shape our school community
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                These principles guide how we learn, work together, and care for
                one another.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <ValueCard
                title="Love of learning"
                description="We encourage curiosity, thoughtful questions, and the confidence to keep learning."
              />
              <ValueCard
                title="Respect and kindness"
                description="We value considerate relationships and a welcoming environment for every learner."
              />
              <ValueCard
                title="Growth and responsibility"
                description="We help pupils develop confidence, independence, and care for their community."
              />
            </div>
          </div>
        </section>

        {/* Mission and vision */}
        <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-100 bg-blue-50 p-8 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our mission
              </p>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-950">
                Help every learner reach their potential
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                To provide a supportive learning environment that encourages
                academic progress, personal development, and responsible
                citizenship.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our vision
              </p>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-950">
                Prepare pupils for a changing world
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                To nurture capable, compassionate learners who are prepared to
                contribute positively to their communities and future
                workplaces.
              </p>
            </article>
          </div>
        </section>

        {/* Admissions call to action */}
        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-blue-700 px-7 py-10 text-white shadow-xl shadow-blue-900/10 sm:px-12 sm:py-12 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-white/90">
                Royal Crest International School
              </p>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                We look forward to welcoming your family
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-white/90">
                Contact us to learn more about joining our school community.
              </p>
            </div>

            <button
              onClick={onAdmissions}
              className="shrink-0 rounded-xl bg-white px-6 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Explore admissions →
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
            <p className="mt-2 text-sm leading-6 text-white/90">
              14 School Road, Ilorin, Kwara State
            </p>
          </div>

          <div className="space-y-2 text-sm text-white/90">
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
              onClick={onBack}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-white"
            >
              Return to home
            </button>
            <button
              onClick={onAdmissions}
              className="underline decoration-white/50 underline-offset-4 transition hover:text-white"
            >
              Apply for admission
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ProgrammeCard({ title, description }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-900 hover:shadow-lg">
      <h3 className="text-xl font-bold text-slate-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  )
}

function ValueCard({ title, description }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-700 hover:shadow-lg hover:shadow-blue-900/5">
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  )
}

export default AboutPage