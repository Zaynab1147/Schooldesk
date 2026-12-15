import { useState } from 'react'

const schoolImages = [
  '/Celebrating-Student-Success.jpeg',
  '/schoolimage.jpg',
  '/schoolimage2.jpg',
  '/schoolimage3.jpg',
]

function AboutPage({ onBack, onAdmissions }) {
  const [currentImage, setCurrentImage] = useState(0)

  function showNextImage() {
    setCurrentImage((currentImage + 1) % schoolImages.length)
  }

  function showPreviousImage() {
    setCurrentImage(
      (currentImage - 1 + schoolImages.length) % schoolImages.length,
    )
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
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-2xl text-white shadow-sm">
              🎓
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

          <button
            onClick={onBack}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800"
          >
            ← Back to home
          </button>
        </nav>
      </header>

      <main>
        {/* Introduction and school photo carousel */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                About our school
              </p>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Royal Crest International School
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
                A caring learning community where students are encouraged to
                discover their strengths, grow in confidence, and prepare for
                the future.
              </p>

              <button
                onClick={onAdmissions}
                className="mt-9 rounded-xl bg-white px-6 py-4 font-semibold text-blue-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50"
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

        {/* Our story */}
        <section className="px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our story
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                A strong foundation for a bright future
              </h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-slate-600">
              <p>
                Royal Crest International School is a community built around
                learning, personal growth, and respect. We aim to give each
                student the support and encouragement to take on new challenges
                and make steady progress.
              </p>
              <p>
                We believe education is strongest when students, families, and
                educators work together. By creating a welcoming and purposeful
                environment, we help learners build knowledge, confidence, and
                good character.
              </p>
            </div>
          </div>
        </section>

        {/* School values */}
        <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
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
                icon="📚"
                title="Love of learning"
                description="We encourage curiosity, thoughtful questions, and the confidence to keep learning."
              />
              <ValueCard
                icon="🤝"
                title="Respect and kindness"
                description="We value considerate relationships and a welcoming environment for every learner."
              />
              <ValueCard
                icon="🌱"
                title="Growth and responsibility"
                description="We help students develop confidence, independence, and care for their community."
              />
            </div>
          </div>
        </section>

        {/* Mission and vision */}
        <section className="px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-100 bg-blue-50 p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                🎯
              </span>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our mission
              </p>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-950">
                Help every learner reach their potential
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                We strive to provide a supportive learning environment that
                encourages academic progress, personal development, and
                responsible citizenship.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                ✨
              </span>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Our vision
              </p>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-950">
                Prepare students for a changing world
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                We aspire to nurture capable, compassionate learners who are
                prepared to contribute positively wherever their future takes
                them.
              </p>
            </article>
          </div>
        </section>

        {/* Closing section */}
        <section className="px-5 pb-20 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-blue-700 px-7 py-10 text-white shadow-xl shadow-blue-900/10 sm:px-12 sm:py-12 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
                Royal Crest International School
              </p>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                We look forward to welcoming you
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-blue-100">
                Get in touch with our school community and begin your child’s
                learning journey.
              </p>
            </div>

            <button
              onClick={onAdmissions}
              className="shrink-0 rounded-xl bg-white px-6 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
            >
              Join our school →
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-xl text-white">
              🎓
            </span>
            <div>
              <p className="font-bold text-slate-900">
                Royal Crest International School
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Learning today. Leading tomorrow.
              </p>
            </div>
          </div>

          <button
            onClick={onBack}
            className="text-left text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            Return to home
          </button>
        </div>
      </footer>
    </div>
  )
}

function ValueCard({ icon, title, description }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl transition group-hover:bg-blue-100">
        {icon}
      </span>
      <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  )
}

export default AboutPage