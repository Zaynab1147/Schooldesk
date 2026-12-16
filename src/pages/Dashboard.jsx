import { useEffect, useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import AppliedStudentsPage from './AppliedStudentsPage.jsx'
import BroadcastSection from './BroadcastSection.jsx'
import FeesPage from './FeesPage'
import ReportPage from './ReportPage'
import MultiplePage from './MultiplePage.jsx'
import ParentChildResultsSection from './ParentChildResultsSection.jsx'
import ClassTeachersPage from './ClassTeachersPage.jsx'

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

const formatNaira = (amount) =>
  `₦${Number(amount || 0).toLocaleString('en-NG')}`

const pageTitles = {
  broadcast: 'Broadcast',
  'applied-students': 'Applied Students',
  fees: 'Fees & payments',
  'multiple-payment': 'Multi-Class Payment',
  reports: 'Reports & analytics',
  results: 'Student Results & Reports',
  'my-wards': 'My Wards & Results',
  'pay-wards': 'Pay for Wards',
  'class-teachers': 'Classes & Teachers',
}

function Dashboard({
  role = 'admin',
  parent = null,
  parents = [],
  onSignOut,
}) {
  const isParent = role === 'parent' && parent
  const [currentPage, setCurrentPage] = useState(
    isParent ? 'my-wards' : 'broadcast',
  )
  const [records, setRecords] = useState(initialStudents)
  const [activityNote, setActivityNote] = useState('')
  const [selectedWardId, setSelectedWardId] = useState(
    parent?.wards?.[0]?.id || '',
  )

  useEffect(() => {
    if (isParent) {
      setCurrentPage('my-wards')
      setSelectedWardId(parent.wards?.[0]?.id || '')
    } else {
      setCurrentPage('broadcast')
    }
  }, [isParent, parent])

  const isBroadcast = !isParent && currentPage === 'broadcast'

  const liveMetrics = useMemo(() => {
    const billedTotal = records.reduce(
      (sum, record) => sum + record.billed,
      0,
    )
    const paidTotal = records.reduce(
      (sum, record) => sum + record.paidAmount,
      0,
    )
    const paymentRatio = billedTotal > 0 ? paidTotal / billedTotal : 0

    const expectedAmount = TOTAL_STUDENTS * TERM_FEE
    const collectedAmount = Math.round(expectedAmount * paymentRatio)
    const outstandingAmount = Math.max(expectedAmount - collectedAmount, 0)
    const collectionPercent = Math.round(paymentRatio * 100)

    return {
      expectedAmount,
      collectedAmount,
      outstandingAmount,
      collectionPercent,
    }
  }, [records])

  function handleRecordBalance(studentId) {
    setRecords((previousRecords) =>
      previousRecords.map((student) => {
        if (student.id !== studentId) return student

        const balance = Math.max(student.billed - student.paidAmount, 0)
        if (balance === 0) return student

        setActivityNote(
          `Recorded ${formatNaira(balance)} balance payment for ${student.name} (${student.className}).`,
        )

        return {
          ...student,
          paidAmount: student.billed,
          paid: formatNaira(student.billed),
          date: '16 Dec 2026',
          status: 'Paid',
        }
      }),
    )
  }

  function handlePaymentRecorded(receipt) {
    if (receipt?.receiptId) {
      setActivityNote(
        `Consolidated payment ${receipt.receiptId} recorded for ${formatNaira(receipt.totalPaid || 0)}.`,
      )
    }
  }

  const activeParentWard = useMemo(() => {
    if (!isParent) return null
    return (
      parent.wards.find((ward) => ward.id === selectedWardId) ||
      parent.wards[0]
    )
  }, [isParent, parent, selectedWardId])

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="bg-blue-900 px-5 py-6 text-white md:sticky md:top-0 md:flex md:h-screen md:w-72 md:shrink-0 md:flex-col md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl">
              <FontAwesomeIcon
                icon={faBook}
                style={{ color: 'rgb(116, 192, 252)' }}
                aria-hidden="true"
              />
            </span>

            <div className="min-w-0">
              <p className="text-sm font-extrabold leading-5 text-white">
                Royal Crest
              </p>
              <p className="text-sm font-extrabold leading-5 text-white">
                International School
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                {isParent ? 'Parent Portal' : 'Admin Portal'}
              </p>
            </div>
          </div>

          <nav aria-label="Dashboard pages" className="mt-10 space-y-2">
            {isParent ? (
              <>
                <SideLink
                  active={currentPage === 'my-wards'}
                  onClick={() => setCurrentPage('my-wards')}
                >
                  My Wards &amp; Results
                </SideLink>

                <SideLink
                  active={currentPage === 'pay-wards'}
                  onClick={() => setCurrentPage('pay-wards')}
                >
                  Pay for Wards
                </SideLink>                <SideLink
                  active={currentPage === 'class-teachers'}
                  onClick={() => setCurrentPage('class-teachers')}
                >
                  Classes &amp; Teachers
                </SideLink>
              </>
            ) : (
              <>
                <SideLink
                  active={currentPage === 'broadcast'}
                  onClick={() => setCurrentPage('broadcast')}
                >
                  Broadcast
                </SideLink>

                <SideLink
                  active={currentPage === 'applied-students'}
                  onClick={() => setCurrentPage('applied-students')}
                >
                  Applied Students
                </SideLink>

                <SideLink
                  active={currentPage === 'fees'}
                  onClick={() => setCurrentPage('fees')}
                >
                  Fees &amp; payments
                </SideLink>

                <SideLink
                  active={currentPage === 'multiple-payment'}
                  onClick={() => setCurrentPage('multiple-payment')}
                >
                  Multi-Class Payment
                </SideLink>

                <SideLink
                  active={currentPage === 'results'}
                  onClick={() => setCurrentPage('results')}
                >
                  Results
                </SideLink>                <SideLink
                  active={currentPage === 'class-teachers'}
                  onClick={() => setCurrentPage('class-teachers')}
                >
                  Classes &amp; Teachers
                </SideLink>

                <SideLink
                  active={currentPage === 'reports'}
                  onClick={() => setCurrentPage('reports')}
                >
                  Reports
                </SideLink>
              </>
            )}
          </nav>
        </div>

        <div className="mt-8 border-t border-blue-800 pt-4">
          <div className="mb-3 rounded-xl bg-blue-800 px-3 py-2 text-xs text-blue-50">
            <div className="font-semibold text-white">
              2026/2027 • 1st Term
            </div>
            <div className="mt-0.5 text-blue-100">
              {isParent
                ? `${parent.name} (${parent.wards.length} ward${
                    parent.wards.length > 1 ? 's' : ''
                  })`
                : `${liveMetrics.collectionPercent}% sample collection pace`}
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

      <main
        className={`min-w-0 flex-1 ${isBroadcast ? 'p-0' : 'p-5 sm:p-8'}`}
      >
        {isBroadcast ? (
          <BroadcastSection />
        ) : (
          <div>
            {activityNote && (
              <div
                role="status"
                className="mb-4 flex items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
              >
                <span>{activityNote}</span>
                <button
                  type="button"
                  onClick={() => setActivityNote('')}
                  className="shrink-0 text-xs font-semibold text-emerald-700 hover:text-emerald-950"
                >
                  Dismiss
                </button>
              </div>
            )}

            <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">
                  Wednesday, 16 December 2026
                </p>
                <h1 className="mt-1 text-2xl font-bold text-slate-950">
                  {pageTitles[currentPage]}
                </h1>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {isParent ? `Parent: ${parent.name}` : 'Bursar workspace'}
              </span>
            </header>

            {isParent && currentPage === 'my-wards' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {parent.wards.map((ward) => {
                    const isSelected = activeParentWard?.id === ward.id

                    return (
                      <button
                        key={ward.id}
                        type="button"
                        onClick={() => setSelectedWardId(ward.id)}
                        className={`rounded-2xl border p-5 text-left transition ${
                          isSelected
                            ? 'border-blue-900 bg-white ring-2 ring-blue-100'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-slate-900">
                            {ward.name}
                          </span>
                          <span className="rounded-md bg-blue-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                            {ward.className}
                          </span>
                        </div>

                        <div className="mt-3 text-xs text-slate-600">
                          Term Average:{' '}
                          <strong className="text-slate-900">
                            {ward.average}
                          </strong>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <ParentChildResultsSection parent={parent} />
              </div>
            )}

            {isParent && currentPage === 'pay-wards' && (
              <MultiplePage
                parent={parent}
                onPaymentRecorded={handlePaymentRecorded}
              />
            )}
            {currentPage === 'class-teachers' && (
              <ClassTeachersPage isAdmin={!isParent} />
            )}

            {!isParent && currentPage === 'applied-students' && (
              <AppliedStudentsPage />
            )}

            {!isParent && currentPage === 'fees' && (
              <FeesPage
                records={records}
                onRecordBalance={handleRecordBalance}
                onBack={() => setCurrentPage('broadcast')}
              />
            )}

            {!isParent && currentPage === 'multiple-payment' && (
              <MultiplePage onPaymentRecorded={handlePaymentRecorded} />
            )}

            {!isParent && currentPage === 'results' && (
              <ParentChildResultsSection />
            )}

            {!isParent && currentPage === 'reports' && (
              <ReportPage
                records={records}
                metrics={liveMetrics}
                onBack={() => setCurrentPage('broadcast')}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

function SideLink({ children, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${
        active
          ? 'bg-blue-800 text-white'
          : 'text-blue-50 hover:bg-blue-800/70'
      }`}
    >
      {children}
    </button>
  )
}

export default Dashboard
