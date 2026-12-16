import { useEffect, useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBullhorn,
  faMagnifyingGlass,
  faPaperPlane,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'

const STORAGE_KEY = 'royal-crest-parent-contacts'

const INITIAL_PARENTS = [
  {
    id: 1,
    parentName: 'Mr. Okon',
    childName: 'Ifeoma Okon',
    childClass: 'Primary 4',
    phone: '0803 000 0000',
    email: 'okon.family@gmail.com',
    owesFees: false,
  },
  {
    id: 2,
    parentName: 'Engr. Emeka Okafor',
    childName: 'Kelechi Praise Okafor',
    childClass: 'SS 1',
    phone: '0805 987 6543',
    email: 'emeka.okafor@shell.com',
    owesFees: true,
  },
  {
    id: 3,
    parentName: 'Alhaji Ibrahim Mohammed',
    childName: 'Zainab Amina Mohammed',
    childClass: 'Primary 4',
    phone: '0818 234 5678',
    email: 'i.mohammed@investcorp.ng',
    owesFees: false,
  },
  {
    id: 4,
    parentName: 'Dr. Babatunde Adeleke',
    childName: 'Somtochukwu Daniel Adeleke',
    childClass: 'JSS 1',
    phone: '0803 456 7890',
    email: 'babatunde.adeleke@gmail.com',
    owesFees: true,
  },
]

const INITIAL_DRAFTS = [
  {
    id: 1,
    title: 'Second instalment due 30 Oct',
    channels: 'WhatsApp, SMS',
    status: 'Draft',
  },
  {
    id: 2,
    title: 'Welcome Muhammed-Fatiu (STU-015)',
    channels: 'WhatsApp, SMS',
    status: 'Draft',
  },
  {
    id: 3,
    title: 'Welcome Phizzy (STU-016)',
    channels: 'WhatsApp, SMS',
    status: 'Draft',
  },
]

const CLASS_OPTIONS = [
  'Nursery',
  'Primary 1',
  'Primary 2',
  'Primary 3',
  'Primary 4',
  'Primary 5',
  'Primary 6',
  'JSS 1',
  'JSS 2',
  'JSS 3',
  'SS 1',
  'SS 2',
  'SS 3',
]

function readSavedParents() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : INITIAL_PARENTS
  } catch {
    return INITIAL_PARENTS
  }
}

function BroadcastSection() {
  const [parents, setParents] = useState(readSavedParents)
  const [audience, setAudience] = useState('all')
  const [selectedClass, setSelectedClass] = useState('Primary 4')
  const [channels, setChannels] = useState({
    whatsapp: true,
    sms: false,
    email: false,
  })
  const [message, setMessage] = useState('')
  const [drafts, setDrafts] = useState(INITIAL_DRAFTS)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')

  const [parentName, setParentName] = useState('')
  const [childName, setChildName] = useState('')
  const [childClass, setChildClass] = useState('Primary 4')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parents))
    } catch {
      setNotice('Contacts could not be saved in this browser.')
    }
  }, [parents])

  const selectedChannels = useMemo(() => {
    const selected = []
    if (channels.whatsapp) selected.push('WhatsApp')
    if (channels.sms) selected.push('SMS')
    if (channels.email) selected.push('Email')
    return selected
  }, [channels])

  const recipients = useMemo(() => {
    if (audience === 'class') {
      return parents.filter((parent) => parent.childClass === selectedClass)
    }

    if (audience === 'fees') {
      return parents.filter((parent) => parent.owesFees)
    }

    return parents
  }, [parents, audience, selectedClass])

  const visibleParents = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return parents

    return parents.filter((parent) =>
      [
        parent.parentName,
        parent.childName,
        parent.childClass,
        parent.phone,
        parent.email,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    )
  }, [parents, search])

  function showNotice(text) {
    setNotice(text)
    window.setTimeout(() => setNotice(''), 3500)
  }

  function toggleChannel(channel) {
    setChannels((previous) => ({
      ...previous,
      [channel]: !previous[channel],
    }))
  }

  function saveDraft() {
    const trimmedMessage = message.trim()

    if (!trimmedMessage) {
      showNotice('Write a message before saving it as a draft.')
      return
    }

    if (selectedChannels.length === 0) {
      showNotice('Choose at least one delivery channel.')
      return
    }

    if (recipients.length === 0) {
      showNotice('There are no saved contacts in this audience.')
      return
    }

    setDrafts((previous) => [
      {
        id: Date.now(),
        title: trimmedMessage,
        channels: selectedChannels.join(', '),
        status: 'Draft',
      },
      ...previous,
    ])
    setMessage('')
    showNotice(`Draft saved for ${recipients.length} selected contacts.`)
  }

  function saveParent(event) {
    event.preventDefault()

    if (!parentName.trim() || !childName.trim() || !phone.trim()) {
      showNotice('Enter the parent name, student name, and phone number.')
      return
    }

    setParents((previous) => [
      {
        id: Date.now(),
        parentName: parentName.trim(),
        childName: childName.trim(),
        childClass,
        phone: phone.trim(),
        email: email.trim(),
        owesFees: false,
      },
      ...previous,
    ])

    setParentName('')
    setChildName('')
    setPhone('')
    setEmail('')
    showNotice('Parent contact saved.')
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-7 sm:px-6 lg:px-8">
      <main className="mx-auto max-w-7xl">
        <header className="mb-7 border-b border-slate-200 pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-900">
            Royal Crest International School
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                School Broadcast
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Prepare clear school announcements for parents and guardians.
              </p>
            </div>

            <a
              href="#parent-directory"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-blue-900 px-4 py-2.5 text-sm font-semibold text-blue-900 transition hover:bg-blue-900 hover:text-white"
            >
              <FontAwesomeIcon icon={faUsers} aria-hidden="true" />
              Manage contacts
            </a>
          </div>
        </header>

        {notice && (
          <div
            role="status"
            className="mb-5 flex items-center justify-between gap-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-950"
          >
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice('')}
              className="shrink-0 font-semibold text-blue-900 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <section className="mb-6 grid gap-4 sm:grid-cols-2">
          <SummaryCard
            label="Saved parent contacts"
            value={parents.length}
            detail="In your parent directory"
            icon={<FontAwesomeIcon icon={faUsers} aria-hidden="true" />}
          />
          <SummaryCard
            label="Message recipients"
            value={recipients.length}
            detail={
              audience === 'class'
                ? selectedClass
                : audience === 'fees'
                  ? 'Families with a fee balance'
                  : 'All saved parent contacts'
            }
            icon={<FontAwesomeIcon icon={faBullhorn} aria-hidden="true" />}
          />
        </section>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="border-b border-slate-100 pb-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-900">
                New announcement
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-slate-950">
                Compose a message
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select who should receive the message and how it should be
                prepared.
              </p>
            </div>

            <div className="mt-5 space-y-5">
              <label className="block text-sm font-semibold text-slate-700">
                Audience
                <select
                  value={audience}
                  onChange={(event) => setAudience(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="all">All saved parent contacts</option>
                  <option value="class">Parents in a specific class</option>
                  <option value="fees">Families with fee balances</option>
                </select>
              </label>

              {audience === 'class' && (
                <label className="block text-sm font-semibold text-slate-700">
                  Class
                  <select
                    value={selectedClass}
                    onChange={(event) => setSelectedClass(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
                  >
                    {CLASS_OPTIONS.map((className) => (
                      <option key={className} value={className}>
                        {className}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-slate-700">
                  Delivery channels
                </legend>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  <ChannelCheckbox
                    label="WhatsApp"
                    checked={channels.whatsapp}
                    onChange={() => toggleChannel('whatsapp')}
                  />
                  <ChannelCheckbox
                    label="SMS"
                    checked={channels.sms}
                    onChange={() => toggleChannel('sms')}
                  />
                  <ChannelCheckbox
                    label="Email"
                    checked={channels.email}
                    onChange={() => toggleChannel('email')}
                  />
                </div>
              </fieldset>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="broadcast-message"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Message
                  </label>
                  <span className="text-xs text-slate-400">
                    {message.length}/1000
                  </span>
                </div>
                <textarea
                  id="broadcast-message"
                  rows={7}
                  maxLength={1000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write your school announcement..."
                  className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm leading-6 outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs leading-5 text-slate-500">
                  This saves a draft only. Messages are not sent from this page.
                </p>
                <button
                  type="button"
                  onClick={saveDraft}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
                  Save as draft
                </button>
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-900">
                Communication guidance
              </p>
              <h2 className="mt-2 font-serif text-xl font-bold text-slate-950">
                Keep families informed
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Use this space to prepare clear notices about school activities,
                admissions, payments, and important dates.
              </p>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-slate-950">
                    Recent drafts
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Messages prepared in this session
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-900">
                  {drafts.length}
                </span>
              </div>

              {drafts.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Your saved drafts will appear here.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {drafts.map((draft) => (
                    <article key={draft.id} className="py-4 first:pt-0 last:pb-0">
                      <p className="break-words text-sm font-semibold text-slate-900">
                        {draft.title}
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        {draft.channels} · {draft.status}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </aside>
        </div>

        <section
          id="parent-directory"
          className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-900">
                Contact management
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-slate-950">
                Parent directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add and search parent or guardian contacts.
              </p>
            </div>
            <span className="text-sm font-semibold text-slate-600">
              {parents.length} saved{' '}
              {parents.length === 1 ? 'contact' : 'contacts'}
            </span>
          </div>

          <form onSubmit={saveParent} className="mt-5 grid gap-4 md:grid-cols-2">
            <FormField
              label="Parent or guardian name"
              value={parentName}
              onChange={setParentName}
              placeholder="Enter full name"
            />
            <FormField
              label="Student name"
              value={childName}
              onChange={setChildName}
              placeholder="Enter student name"
            />

            <label className="block text-sm font-semibold text-slate-700">
              Student class
              <select
                value={childClass}
                onChange={(event) => setChildClass(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
              >
                {CLASS_OPTIONS.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </label>

            <FormField
              label="Phone number"
              type="tel"
              value={phone}
              onChange={setPhone}
              placeholder="Enter phone number"
            />
            <FormField
              label="Email address"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="Optional"
              optional
            />

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-lg border border-blue-900 px-5 py-3 text-sm font-semibold text-blue-900 transition hover:bg-blue-900 hover:text-white sm:w-auto"
              >
                Save parent contact
              </button>
            </div>
          </form>

          <div className="mt-7 border-t border-slate-100 pt-5">
            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Saved contacts ({visibleParents.length})
              </h3>

              <label className="relative block w-full sm:max-w-xs">
                <span className="sr-only">Search parent contacts</span>
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search parent contacts"
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Parent / guardian</th>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Class</th>
                    <th className="px-4 py-3 font-semibold">Contact details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleParents.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-8 text-center text-slate-500"
                      >
                        No matching parent contact found.
                      </td>
                    </tr>
                  ) : (
                    visibleParents.map((parent) => (
                      <tr key={parent.id} className="hover:bg-slate-50">
                        <td className="px-4 py-4 font-semibold text-slate-900">
                          {parent.parentName}
                        </td>
                        <td className="px-4 py-4 text-slate-700">
                          {parent.childName}
                        </td>
                        <td className="px-4 py-4 text-slate-700">
                          {parent.childClass}
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          <div>{parent.phone}</div>
                          {parent.email && (
                            <div className="mt-1 break-all text-xs text-slate-500">
                              {parent.email}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function SummaryCard({ label, value, detail, icon }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
          {icon}
        </span>
      </div>
    </article>
  )
}

function ChannelCheckbox({ label, checked, onChange }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-blue-900"
      />
      <span>{label}</span>
    </label>
  )
}

function FormField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  optional = false,
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      {optional && (
        <span className="ml-1 font-normal text-slate-400">(optional)</span>
      )}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={!optional}
        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm font-normal outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}

export default BroadcastSection