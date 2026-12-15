import { useState } from 'react'
import Brand from '../components/Brand'
import StudentsPage from './StudentsPage'
import FeesPage from './FeesPage'

const students = [
  { name: 'Amara Okafor', className: 'Primary 4', paid: '₦85,000', status: 'Paid' },
  { name: 'David Bello', className: 'Primary 3', paid: '₦50,000', status: 'Balance due' },
  { name: 'Zara Ibrahim', className: 'Primary 5', paid: '₦85,000', status: 'Paid' },
  { name: 'Daniel Eze', className: 'Primary 2', paid: '₦35,000', status: 'Balance due' },
]

function Dashboard({ onSignOut }) {
  const [currentPage, setCurrentPage] = useState('overview')

  if (currentPage === 'students') {
    return <StudentsPage onBack={() => setCurrentPage('overview')} />
  }

  if (currentPage === 'fees') {
    return <FeesPage onBack={() => setCurrentPage('overview')} />
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="bg-blue-950 px-5 py-6 text-white md:min-h-screen md:w-64">
        <Brand light />

        <nav className="mt-10 space-y-2">
          <SideLink active onClick={() => setCurrentPage('overview')}>
            Overview
          </SideLink>
          <SideLink onClick={() => setCurrentPage('students')}>
            Students
          </SideLink>
          <SideLink onClick={() => setCurrentPage('fees')}>
            Fees & payments
          </SideLink>
          <SideLink>Reports</SideLink>
        </nav>

        <button
          onClick={onSignOut}
          className="mt-8 rounded-lg px-3 py-2 text-sm text-blue-100 hover:bg-blue-900"
        >
          Sign out
        </button>
      </aside>

      <main className="flex-1 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Monday, 14 December 2026</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-950">
              School overview
            </h1>
          </div>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            Demo account
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Total students" value="248" />
          <Stat label="Fees expected" value="₦6.7m" />
          <Stat label="Fees collected" value="₦4.8m" />
          <Stat label="Outstanding" value="₦1.9m" />
        </div>

        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Recent student fee records
          </h2>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="px-3 py-3 font-medium">Student</th>
                  <th className="px-3 py-3 font-medium">Class</th>
                  <th className="px-3 py-3 font-medium">Paid</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.name}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-3 py-4 font-semibold text-slate-800">
                      {student.name}
                    </td>
                    <td className="px-3 py-4 text-slate-600">
                      {student.className}
                    </td>
                    <td className="px-3 py-4 text-slate-600">{student.paid}</td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
    </div>
  )
}

function SideLink({ children, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
        active ? 'bg-blue-800 text-white' : 'text-blue-100 hover:bg-blue-900'
      }`}
    >
      {children}
    </button>
  )
}

export default Dashboard