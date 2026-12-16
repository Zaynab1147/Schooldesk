import { useMemo, useState } from 'react'
import Brand from '../components/Brand'
import StudentsPage from './StudentsPage'
import FeesPage from './FeesPage'
import ReportPage from './ReportPage'

const TERM_FEE = 85000
const TOTAL_STUDENTS = 248

const initialStudents = [
  {
    id: 'RC-101',
    name: 'Amara Okafor',
    className: 'Primary 4',
    billed: TERM_FEE,
    paidAmount: 85000,
    paid: '₦85,000',
    method: 'Bank Transfer',
    date: '11 Dec 2026',
    status: 'Paid',
  },
  {
    id: 'RC-102',
    name: 'David Bello',
    className: 'Primary 3',
    billed: TERM_FEE,
    paidAmount: 50000,
    paid: '₦50,000',
    method: 'POS',
    date: '04 Dec 2026',
    status: 'Balance due',
  },
  {
    id: 'RC-103',
    name: 'Zara Ibrahim',
    className: 'Primary 5',
    billed: TERM_FEE,
    paidAmount: 85000,
    paid: '₦85,000',
    method: 'Online Gateway',
    date: '09 Dec 2026',
    status: 'Paid',
  },
  {
    id: 'RC-104',
    name: 'Daniel Eze',
    className: 'Primary 2',
    billed: TERM_FEE,
    paidAmount: 35000,
    paid: '₦35,000',
    method: 'Bank Transfer',
    date: '28 Nov 2026',
    status: 'Balance due',
  },
]

const overviewStats = [
  { label: 'Total students', value: '248', detail: 'Primary 1–6 enrolled' },
  { label: 'Fees expected', value: '₦6.7m', detail: '₦85,000 term standard' },
  { label: 'Fees collected', value: '₦4.8m', detail: '71.6% collected' },
  { label: 'Outstanding', value: '₦1.9m', detail: '28.4% pending' },
]

const formatNaira = (amount) => `₦${Number(amount || 0).toLocaleString('en-NG')}`

function Dashboard({ onSignOut }) {
  const [currentPage, setCurrentPage] = useState('reports')
  const [showOverviewStrip, setShowOverviewStrip] = useState(true)
  const [records, setRecords] = useState(initialStudents)
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activityNote, setActivityNote] = useState('')

  const activePage = currentPage === 'Reports' ? 'reports' : currentPage
  const isOverview = activePage === 'overview'

  const liveMetrics = useMemo(() => {
    const sampleBilled = records.reduce((sum, r) => sum + r.billed, 0)
    const samplePaid = records.reduce((sum, r) => sum + r.paidAmount, 0)
    const ratio = sampleBilled > 0 ? samplePaid / sampleBilled : 0

    const expectedAmount = TOTAL_STUDENTS * TERM_FEE
    const collectedAmount = Math.round(expectedAmount * ratio)
    const outstandingAmount = Math.max(expectedAmount - collectedAmount, 0)
    const collectionPercent = Math.round(ratio * 100)

    return {
      expectedAmount,
      collectedAmount,
      outstandingAmount,
      collectionPercent,
    }
  }, [records])

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return records.filter((student) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'paid' && student.status === 'Paid') ||
        (statusFilter === 'due' && student.status === 'Balance due')

      const matchesQuery =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.className.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query)

      return matchesStatus && matchesQuery
    })
  }, [records, statusFilter, searchQuery])

  const handleRecordBalance = (studentId) => {
    setRecords((prev) =>
      prev.map((student) => {
        if (student.id !== studentId) return student
        const balance = Math.max(student.billed - student.paidAmount, 0)
        if (balance === 0) return student

        setActivityNote(
          `Recorded ${formatNaira(balance)} balance payment for ${student.name} (${student.className}).`
        )

        return {
          ...student,
          paidAmount: student.billed,
          paid: formatNaira(student.billed),
          date: '16 Dec 2026',
          status: 'Paid',
        }
      })
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="bg-blue-700 px-5 py-6 text-white md:sticky md:top-0 md:flex md:h-screen md:w-64 md:flex-col md:justify-between">
        <div>
          <Brand light />

          <nav aria-label="Main navigation" className="mt-10 space-y-2">
            <SideLink
              active={activePage === 'overview'}
              onClick={() => setCurrentPage('overview')}
            >
              Overview
            </SideLink>
            <SideLink
              active={activePage === 'students'}
              onClick={() => setCurrentPage('students')}
            >
              Students
            </SideLink>
            <SideLink
              active={activePage === 'fees'}
              onClick={() => setCurrentPage('fees')}
            >
              Fees &amp; payments
            </SideLink>
            <SideLink
              active={activePage === 'reports'}
              onClick={() => setCurrentPage('reports')}
            >
              Reports
            </SideLink>
          </nav>
        </div>

        <div className="mt-8 border-t border-blue-600 pt-4">
          <div className="mb-3 rounded-xl bg-blue-800/80 px-3 py-2 text-xs text-blue-50">
            <div className="font-semibold text-white">2026/2027 • 1st Term</div>
            <div className="mt-0.5 text-blue-100">
              {liveMetrics.collectionPercent}% sample collection pace
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full rounded-lg px-3 py-2 text-left text-sm text-blue-50 transition hover:bg-blue-800"
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Wednesday, 16 December 2026</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-950">
              {isOverview
                ? 'School overview'
                : activePage === 'reports'
                  ? 'Reports & analytics'
                  : activePage === 'students'
                    ? 'Students'
                    : 'Fees & payments'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {!isOverview && (
              <button
                type="button"
                onClick={() => setShowOverviewStrip((prev) => !prev)}
                aria-expanded={showOverviewStrip}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-100"
              >
                {showOverviewStrip ? 'Hide overview' : 'Show overview'}
              </button>
            )}

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Bursar workspace
            </span>
          </div>
        </div>

        {activityNote && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
            <span>{activityNote}</span>
            <button
              type="button"
              onClick={() => setActivityNote('')}
              className="ml-4 text-xs font-semibold text-emerald-700 hover:text-emerald-950"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Smoothly collapsible overview cards when inside sub-pages */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            isOverview || showOverviewStrip
              ? 'mt-6 grid-rows-[1fr] opacity-100'
              : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid gap-4 pb-1 sm:grid-cols-2 xl:grid-cols-4">
              {overviewStats.map((stat) => (
                <Stat
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  detail={stat.detail}
                  compact={!isOverview}
                />
              ))}
            </div>
          </div>
        </div>

        {isOverview ? (
          <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recent student fee records
                </h2>
                <p className="text-xs text-slate-500">
                  Filter by status or record remaining balance directly
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student or class..."
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
                />

                {[
                  { key: 'all', label: 'All' },
                  { key: 'paid', label: 'Paid' },
                  { key: 'due', label: 'Balance due' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      statusFilter === tab.key
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="px-3 py-3 font-medium">Student</th>
                    <th className="px-3 py-3 font-medium">Class</th>
                    <th className="px-3 py-3 font-medium">Paid</th>
                    <th className="px-3 py-3 font-medium">Balance</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 text-right font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => {
                    const balance = Math.max(
                      student.billed - student.paidAmount,
                      0
                    )

                    return (
                      <tr
                        key={student.id}
                        className="border-b border-slate-100 transition hover:bg-slate-50/80 last:border-0"
                      >
                        <td className="px-3 py-4">
                          <div className="font-semibold text-slate-800">
                            {student.name}
                          </div>
                          <div className="text-xs text-slate-400">
                            {student.id} • {student.method} • {student.date}
                          </div>
                        </td>
                        <td className="px-3 py-4 text-slate-600">
                          {student.className}
                        </td>
                        <td className="px-3 py-4 font-medium text-slate-800">
                          {student.paid}
                        </td>
                        <td className="px-3 py-4 text-slate-600">
                          {balance > 0 ? formatNaira(balance) : '—'}
                        </td>
                        <td className="px-3 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              student.status === 'Paid'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {student.status}
                          </span>
                        </td>
                        <td className="px-3 py-4 text-right">
                          {balance > 0 ? (
                            <button
                              type="button"
                              onClick={() => handleRecordBalance(student.id)}
                              className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                            >
                              Record balance
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400">
                              Cleared
                            </span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <div className="mt-6">
            {activePage === 'students' && (
              <StudentsPage
                records={records}
                onBack={() => setCurrentPage('overview')}
              />
            )}
            {activePage === 'fees' && (
              <FeesPage
                records={records}
                onRecordBalance={handleRecordBalance}
                onBack={() => setCurrentPage('overview')}
              />
            )}
            {activePage === 'reports' && (
              <ReportPage
                records={records}
                metrics={liveMetrics}
                onBack={() => setCurrentPage('overview')}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

function Stat({ label, value, detail, compact = false }) {
  return (
    <div
      className={`rounded-xl border border-slate-100 bg-white shadow-sm transition ${
        compact ? 'px-4 py-3' : 'p-5'
      }`}
    >
      <p className="text-sm text-slate-500">{label}</p>
      <p
        className={`font-bold text-slate-950 ${
          compact ? 'mt-1 text-xl' : 'mt-2 text-2xl'
        }`}
      >
        {value}
      </p>
      {detail && <p className="mt-1 text-xs text-slate-400">{detail}</p>}
    </div>
  )
}

function SideLink({ children, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
        active ? 'bg-blue-800 text-white' : 'text-blue-50 hover:bg-blue-800/70'
      }`}
    >
      {children}
    </button>
  )
}

export default Dashboard