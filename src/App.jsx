import { useState } from 'react'
import WelcomePage from './pages/WelcomePage'
import LandingPage from './pages/LandingPage'
import AboutPage from './pages/AboutPage'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Admission from './pages/Admission'
import ContactPage from './pages/ContactPage'
import PortalLoginPage from './pages/PortalLoginPage'

function App() {
  const [page, setPage] = useState('welcome')

  function openDashboard(event) {
    event.preventDefault()
    setPage('dashboard')
  }

  if (page === 'welcome') {
    return <WelcomePage onEnter={() => setPage('home')} />
  }

  if (page === 'signin') {
    return (
      <PortalLoginPage
        onBack={() => setPage('home')}
        onSubmit={openDashboard}
        onAdmissions={() => setPage('admissions')}
      />
    )
  }

  if (page === 'signup') {
    return (
      <AuthPage
        title="Create a demo account"
        subtitle="Enter sample details to preview the school portal."
        buttonText="Sign up"
        onSubmit={openDashboard}
        onBack={() => setPage('home')}
        switchText="Already have a demo account?"
        switchAction="Sign in"
        onSwitch={() => setPage('signin')}
      >
        <FormField label="Your name" placeholder="e.g. Ada Okafor" />
        <FormField
          label="School name"
          placeholder="Royal Crest International School"
        />
        <FormField
          label="Email address"
          type="email"
          placeholder="you@school.com"
        />
        <FormField
          label="Password"
          type="password"
          placeholder="Enter any password"
        />
      </AuthPage>
    )
  }

  if (page === 'dashboard') {
    return <Dashboard onSignOut={() => setPage('home')} />
  }

  if (page === 'about') {
    return (
      <AboutPage
        onBack={() => setPage('home')}
        onAdmissions={() => setPage('admissions')}
      />
    )
  }

  if (page === 'admissions') {
    return (
      <Admission
        onBack={() => setPage('home')}
        onSignIn={() => setPage('signin')}
      />
    )
  }

  if (page === 'contact') {
    return (
      <ContactPage
        onBack={() => setPage('home')}
        onSignIn={() => setPage('signin')}
      />
    )
  }

  return (
    <LandingPage
      onSignIn={() => setPage('signin')}
      onAbout={() => setPage('about')}
      onAdmissions={() => setPage('admissions')}
      onContact={() => setPage('contact')}
    />
  )
}

function FormField({ label, type = 'text', placeholder }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        type={type}
        placeholder={placeholder}
        required
      />
    </label>
  )
}

export default App