import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail
} from "firebase/auth";
import { auth } from "../components/firebase";

function PortalLoginPage({ onBack, onSubmit, onAdmissions }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("Student");
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const formatEmail = (input) => {
    const trimmed = input.trim();
    return trimmed.includes("@") ? trimmed : `${trimmed.toLowerCase()}@royalcrest.edu.ng`;
  };

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const email = formatEmail(loginId);

      if (isSignUp) {
        if (!fullName.trim()) {
          setError("Please enter your full name.");
          setLoading(false);
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: `${fullName.trim()} (${role})`
        });
        if (onSubmit) {
          onSubmit(event, userCredential.user);
        }
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        if (onSubmit) {
          onSubmit(event, userCredential.user);
        }
      }
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("An account with this Login ID or email already exists.");
      } else if (err.code === "auth/weak-password") {
        setError("Password must be at least 6 characters long.");
      } else {
        setError("Invalid login ID or password. Please check your details and try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setMessage("");

    if (!loginId.trim()) {
      setError("Enter your Login ID or email address above first to reset your password.");
      return;
    }

    try {
      const email = formatEmail(loginId);
      await sendPasswordResetEmail(auth, email);
      setMessage(`Password reset link sent to ${email}.`);
    } catch (err) {
      setError("Could not send reset email. Please verify your Login ID or contact the school office.");
    }
  }
  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">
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
            {isSignUp
              ? "Create your portal account to access fee details, school updates, and academic records."
              : "Sign in to access the school portal. Parents, students, and staff can use the login details provided by the school."}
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
      <section className="flex items-center justify-center px-6 py-14 sm:px-10 lg:min-h-screen lg:px-14">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              {isSignUp ? "📝" : "🔐"}
            </span>
            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
              {isSignUp ? "New portal registration" : "Secure access"}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {isSignUp ? "Create account" : "Portal sign in"}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              {isSignUp
                ? "Enter your details below to register for portal access."
                : "Use the login ID and password or PIN assigned to you by the school."}
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <>
                <label className="block text-sm font-semibold text-slate-700">
                  Full Name
                  <input
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                  Account Role
                  <select
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="Student">Student</option>
                    <option value="Parent">Parent</option>
                    <option value="Staff">Staff</option>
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
                placeholder="Enter your school login ID or email"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Password or PIN
              <input
                name="password"
                type="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                placeholder={isSignUp ? "Create a password (min. 6 characters)" : "Enter your password or PIN"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white shadow-lg shadow-blue-700/15 transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:opacity-60"
            >
              {loading
                ? isSignUp
                  ? "Creating account..."
                  : "Signing in..."
                : isSignUp
                ? "Create account"
                : "Sign in to portal"}{" "}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between gap-4 text-sm">
            {!isSignUp ? (
              <button
                type="button"
                onClick={handleForgotPassword}
                className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
              >
                Forgot password?
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
                setMessage("");
              }}
              className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
            >
              {isSignUp ? "Sign in instead" : "Create account"}
            </button>
          </div>

          <div className="mt-4 text-right text-sm">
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
  );
}

export default PortalLoginPage;
