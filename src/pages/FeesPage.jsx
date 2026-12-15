const payments = [
  { id: 'PAY-001', student: 'Amara Okafor', className: 'Primary 4', amount: '₦85,000', method: 'Bank transfer', status: 'Paid' },
  { id: 'PAY-002', student: 'David Bello', className: 'Primary 3', amount: '₦50,000', method: 'Cash', status: 'Part payment' },
  { id: 'PAY-003', student: 'Zara Ibrahim', className: 'Primary 5', amount: '₦85,000', method: 'Bank transfer', status: 'Paid' },
  { id: 'PAY-004', student: 'Daniel Eze', className: 'Primary 2', amount: '₦35,000', method: 'POS', status: 'Part payment' },
]

function FeesPage({ onBack }) {
  return (
    <main className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={onBack}
          className="mb-6 text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to overview
        </button>

        <div>
          <p className="text-sm text-slate-500">SchoolDesk demo</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Fees & payments
          </h1>
          <p className="mt-2 text-slate-600">
            Review sample fee payments recorded for students.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <SummaryCard label="Fees expected" amount="₦6.7m" />
          <SummaryCard label="Fees collected" amount="₦4.8m" />
          <SummaryCard label="Outstanding" amount="₦1.9m" />
        </div>

        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-bold text-slate-900">Recent payments</h2>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              {payments.length} sample records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="px-3 py-3 font-medium">Payment ID</th>
                  <th className="px-3 py-3 font-medium">Student</th>
                  <th className="px-3 py-3 font-medium">Class</th>
                  <th className="px-3 py-3 font-medium">Amount paid</th>
                  <th className="px-3 py-3 font-medium">Method</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-slate-100 last:border-0">
                    <td className="px-3 py-4 text-slate-500">{payment.id}</td>
                    <td className="px-3 py-4 font-semibold text-slate-800">{payment.student}</td>
                    <td className="px-3 py-4 text-slate-600">{payment.className}</td>
                    <td className="px-3 py-4 text-slate-600">{payment.amount}</td>
                    <td className="px-3 py-4 text-slate-600">{payment.method}</td>
                    <td className="px-3 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        payment.status === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}

function SummaryCard({ label, amount }) {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-950">{amount}</p>
    </article>
  )
}

export default FeesPage