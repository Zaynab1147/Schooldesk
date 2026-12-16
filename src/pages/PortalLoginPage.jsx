import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { auth } from '../components/firebase'

function PortalLoginPage({ parents = [], onBack, onSubmit, onAdmissions }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [fullName, setFullName] = useState('')
  const [loginRole, setLoginRole] = useState('admin') // 'admin' | 'parent'
  const [selectedParentId, setSelectedParentId] = useState(
    parents[0]?.id || 'PAR-001',
  )
  const [signUpRole, setSignUpRole] = useState('Parent')
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  function formatEmail(input) {
    const trimmed = input.trim()
    return trimmed.includes('@')
      ? trimmed
      : `${trimmed.toLowerCase()}@royalcrest.edu.ng`
  }

  function resolveParentIdFromInput() {
    const cleaned = loginId.trim().toLowerCase()
    if (cleaned) {
      const matched = parents.find(
        (p) =>
          p.id.toLowerCase() === cleaned ||
          p.email.toLowerCase() === cleaned ||
          p.phone.replace(/\s+/g, '').toLowerCase() ===
            cleaned.replace(/\s+/g, ''),
      )
      if (matched) return matched.id
    }
    return selectedParentId || parents[0]?.id || 'PAR-001'
  }

  function handleQuickParentSelect(nextParentId) {
    setSelectedParentId(nextParentId)
    const found = parents.find((p) => p.id === nextParentId)
    if (found && !loginId.trim()) {
      setLoginId(found.email)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      const email = formatEmail(loginId)
      const resolvedRole = isSignUp
        ? signUpRole === 'Parent'
          ? 'parent'
          : 'admin'
        : loginRole
      const resolvedParentId =
        resolvedRole === 'parent' ? resolveParentIdFromInput() : null

      if (isSignUp) {
        if (!fullName.trim()) {
          setError('Please enter your full name.')
          return
        }

        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        )

        await updateProfile(userCredential.user, {
          displayName: `${fullName.trim()} (${signUpRole})`,
        })

        onSubmit?.(event, resolvedRole, resolvedParentId, userCredential.user)
      } else {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password,
        )

        onSubmit?.(event, resolvedRole, resolvedParentId, userCredential.user)
      }
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('An account with this Login ID or email already exists.')
      } else if (err.code === 'auth/weak-password') {
        setError('Password must be at least 6 characters long.')
      } else {
        setError(
          'Invalid login ID or password. Please check your details and try again.',
        )
      }
    } finally {
      setLoading(false)
    }
  }

  async function handleForgotPassword() {
    setError('')
    setMessage('')

    if (!loginId.trim()) {
      setError(
        'Enter your Login ID or email address above first to reset your password.',
      )
      return
    }

    try {
      const email = formatEmail(loginId)
      await sendPasswordResetEmail(auth, email)
      setMessage(`Password reset link sent to ${email}.`)
    } catch {
      setError(
        'Could not send reset email. Please verify your Login ID or contact the school office.',
      )
    }
  }

  function toggleSignUp() {
    setIsSignUp((current) => !current)
    setError('')
    setMessage('')
  }

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      <section className="relative flex min-h-[360px] flex-col justify-between overflow-hidden bg-blue-900 px-6 py-7 text-white sm:px-10 lg:min-h-screen lg:px-14 lg:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-blue-700/40 blur-3xl"
        />

        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-xl">
              <FontAwesomeIcon
                icon={faBook}
                style={{ color: 'rgb(116, 192, 252)' }}
                aria-hidden="true"
              />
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
            {isSignUp
              ? 'Create your portal account to access school services and updates.'
              : 'Sign in to access the school portal. Parents, students, and staff can use the login details provided by the school.'}
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-sm text-blue-100">
            <PortalShortcut>Broadcast</PortalShortcut>
            <PortalShortcut>Applied Students</PortalShortcut>
            <PortalShortcut>Fees &amp; Payments</PortalShortcut>
            <PortalShortcut>Results &amp; Reports</PortalShortcut>
          </div>
        </div>

        <p className="relative mt-10 text-xs text-blue-200">
          Royal Crest International School
        </p>
      </section>

      <section className="flex items-center justify-center px-6 py-14 sm:px-10 lg:min-h-screen lg:px-14">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl text-blue-900">
              <FontAwesomeIcon icon={faBook} aria-hidden="true" />
            </span>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-blue-900">
              {isSignUp ? 'New portal registration' : 'School portal'}
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {isSignUp ? 'Create account' : 'Portal sign in'}
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              {isSignUp
                ? 'Enter your details below to register for portal access.'
                : 'Select Admin or Parent access and sign in with your credentials.'}
            </p>
          </div>

          {!isSignUp && (
            <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setLoginRole('admin')}
                className={`rounded-lg py-2.5 text-sm font-bold transition ${
                  loginRole === 'admin'
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                Admin Sign In
              </button>
              <button
                type="button"
                onClick={() => setLoginRole('parent')}
                className={`rounded-lg py-2.5 text-sm font-bold transition ${
                  loginRole === 'parent'
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                Parent Sign In
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {message && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isSignUp && loginRole === 'parent' && parents.length > 0 && (
              <label className="block text-sm font-semibold text-slate-700">
                Linked Parent Profile
                <select
                  name="parentAccount"
                  value={selectedParentId}
                  onChange={(event) => handleQuickParentSelect(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition focus:border-blue-900 focus:ring-4 focus:ring-blue-100"
                >
                  {parents.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.wards.length} ward
                      {p.wards.length > 1 ? 's' : ''})
                    </option>
                  ))}
                </select>
              </label>
            )}

            {isSignUp && (
              <>
                <label className="block text-sm font-semibold text-slate-700">
                  Full name
                  <input
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-900 focus:ring-4 focus:ring-blue-100"
                  />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                  Account role
                  <select
                    name="role"
                    value={signUpRole}
                    onChange={(event) => setSignUpRole(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition focus:border-blue-900 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="Parent">Parent</option>
                    <option value="Admin">Admin</option>
                    <option value="Staff">Staff</option>
                    <option value="Student">Student</option>
                  </select>
                </label>
              </>
            )}

            <label className="block text-sm font-semibold text-slate-700">
              Login ID
              <input
                name="loginId"
                type="text"
                autoComplete="username"
                placeholder={
                  !isSignUp && loginRole === 'parent'
                    ? 'Enter parent email, phone, or login ID'
                    : 'Enter your school login ID or email'
                }
                value={loginId}
                onChange={(event) => setLoginId(event.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-900 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Password or PIN
              <input
                name="password"
                type="password"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                placeholder={
                  isSignUp
                    ? 'Create a password (min. 6 characters)'
                    : 'Enter your password or PIN'
                }
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-900 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-900 px-5 py-4 font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? isSignUp
                  ? 'Creating account...'
                  : 'Signing in...'
                : isSignUp
                  ? 'Create account'
                  : `Sign in as ${loginRole === 'parent' ? 'Parent' : 'Admin'}`}{' '}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between gap-4 text-sm">
            {!isSignUp ? (
              <button
                type="button"
                onClick={handleForgotPassword}
                className="font-semibold text-blue-900 underline underline-offset-4 hover:text-blue-700"
              >
                Forgot password?
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={toggleSignUp}
              className="font-semibold text-blue-900 underline underline-offset-4 hover:text-blue-700"
            >
              {isSignUp ? 'Sign in instead' : 'Create account'}
            </button>
          </div>

          <div className="mt-4 text-right text-sm">
            <button
              type="button"
              onClick={onAdmissions}
              className="font-semibold text-blue-900 underline underline-offset-4 hover:text-blue-700"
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

function PortalShortcut({ children }) {
  return (
    <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white">
      {children}
    </span>
  )
}

export default PortalLoginPage