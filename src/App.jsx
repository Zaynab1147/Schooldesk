import { useState } from 'react'
import WelcomePage from './pages/WelcomePage'
import LandingPage from './pages/LandingPage'
import AboutPage from './pages/AboutPage'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Admission from './pages/Admission'
import ContactPage from './pages/ContactPage'
import PortalLoginPage from './pages/PortalLoginPage'

export const PARENT_ACCOUNTS = [
  {
    id: 'PAR-001',
    name: 'Engr. Emeka Okafor',
    phone: '0805 987 6543',
    email: 'emeka.okafor@shell.com',
    wards: [
      {
        id: 'STU-012',
        name: 'Kelechi Praise Okafor',
        className: 'SS 1',
        balance: 0,
        average: '78.4%',
      },
      {
        id: 'STU-028',
        name: 'Chidinma Okafor',
        className: 'Primary 4',
        balance: 99000,
        average: '84.0%',
      },
    ],
  },
  {
    id: 'PAR-002',
    name: 'Alhaji Ibrahim Mohammed',
    phone: '0818 234 5678',
    email: 'i.mohammed@investcorp.ng',
    wards: [
      {
        id: 'STU-019',
        name: 'Zainab Amina Mohammed',
        className: 'Primary 4',
        balance: 110000,
        average: '74.5%',
      },
    ],
  },
  {
    id: 'PAR-003',
    name: 'Mr. Okon',
    phone: '0803 000 0000',
    email: 'okon.family@gmail.com',
    wards: [
      {
        id: 'STU-008',
        name: 'Ifeoma Okon',
        className: 'Primary 4',
        balance: 85000,
        average: '76.2%',
      },
    ],
  },
  {
    id: 'PAR-004',
    name: 'Dr. Babatunde Adeleke',
    phone: '0803 456 7890',
    email: 'babatunde.adeleke@gmail.com',
    wards: [
      {
        id: 'STU-014',
        name: 'Somtochukwu Daniel Adeleke',
        className: 'JSS 1',
        balance: 126000,
        average: '81.0%',
      },
    ],
  },
]

function App() {
  const [page, setPage] = useState('welcome')
  const [session, setSession] = useState(null)

  function openDashboard(event, role = 'admin', parentId = null) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault()
    }

    if (role === 'parent') {
      const resolvedParentId = parentId || PARENT_ACCOUNTS[0].id
      setSession({ role: 'parent', parentId: resolvedParentId })
    } else {
      setSession({ role: 'admin', parentId: null })
    }

    setPage('dashboard')
  }

  function handleSignOut() {
    setSession(null)
    setPage('home')
  }

  if (page === 'welcome') {
    return <WelcomePage onEnter={() => setPage('home')} />
  }

  if (page === 'signin') {
    return (
      <PortalLoginPage
        parents={PARENT_ACCOUNTS}
        onBack={() => setPage('home')}
        onSubmit={(e, role = 'admin', parentId = null) =>
          openDashboard(e, role, parentId)
        }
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
        onSubmit={(e) => openDashboard(e, 'admin', null)}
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
    const activeSession = session || { role: 'admin', parentId: null }
    const activeParent =
      activeSession.role === 'parent'
        ? PARENT_ACCOUNTS.find((p) => p.id === activeSession.parentId) ||
          PARENT_ACCOUNTS[0]
        : null

    return (
      <Dashboard
        role={activeSession.role}
        parent={activeParent}
        parents={PARENT_ACCOUNTS}
        onSignOut={handleSignOut}
      />
    )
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