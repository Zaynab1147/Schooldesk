import { useMemo, useState } from 'react'

const CLASSES = ['All Classes', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5']

const DEFAULT_ITEMS = [
  { id: 'tuition', label: 'First Term Tuition Fee', amount: 60000 },
  { id: 'books', label: 'Textbooks & Exercise Pack', amount: 15000 },
  { id: 'levy', label: 'Development & ICT Levy', amount: 10000 },
]

const THIRTY_STUDENTS = [
  { name: 'Amara Okafor', className: 'Primary 4', guardian: 'Mr. Chinedu Okafor', phone: '+234 806 219 5501', paidAmount: 85000, method: 'Bank Transfer', date: '11 Dec 2026' },
  { name: 'David Bello', className: 'Primary 3', guardian: 'Mrs. Funke Bello', phone: '+234 803 412 8890', paidAmount: 50000, method: 'POS Terminal', date: '04 Dec 2026' },
  { name: 'Zara Ibrahim', className: 'Primary 5', guardian: 'Alhaji Musa Ibrahim', phone: '+234 805 330 6120', paidAmount: 85000, method: 'Online Gateway (Paystack)', date: '09 Dec 2026' },
  { name: 'Daniel Eze', className: 'Primary 2', guardian: 'Mrs. Ngozi Eze', phone: '+234 812 674 9022', paidAmount: 35000, method: 'Bank Transfer', date: '28 Nov 2026' },
  { name: 'Ifeoma Okon', className: 'Primary 4', guardian: 'Mr. Samuel Okon', phone: '+234 802 118 4410', paidAmount: 60000, method: 'POS Terminal', date: '02 Dec 2026' },
  { name: 'Tunde Adeyemi', className: 'Primary 5', guardian: 'Mrs. Bimpe Adeyemi', phone: '+234 809 304 1928', paidAmount: 85000, method: 'Bank Transfer', date: '07 Dec 2026' },
  { name: 'Chinedu Obi', className: 'Primary 3', guardian: 'Mr. Kenneth Obi', phone: '+234 813 702 8841', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Ngozi Adaeze', className: 'Primary 2', guardian: 'Mrs. Joy Adaeze', phone: '+234 706 441 2903', paidAmount: 85000, method: 'Online Gateway (Paystack)', date: '10 Dec 2026' },
  { name: 'Emeka Nwosu', className: 'Primary 4', guardian: 'Mr. Paul Nwosu', phone: '+234 803 882 1904', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Fatima Aliyu', className: 'Primary 5', guardian: 'Mallam Usman Aliyu', phone: '+234 805 619 7721', paidAmount: 45000, method: 'Cash', date: '01 Dec 2026' },
  { name: 'Kelvin Eze', className: 'Primary 3', guardian: 'Mrs. Grace Eze', phone: '+234 812 908 3312', paidAmount: 85000, method: 'Bank Transfer', date: '08 Dec 2026' },
  { name: 'Blessing Uche', className: 'Primary 2', guardian: 'Mr. Victor Uche', phone: '+234 809 127 6540', paidAmount: 50000, method: 'POS Terminal', date: '03 Dec 2026' },
  { name: 'Chisom Okeke', className: 'Primary 4', guardian: 'Mrs. Chinwe Okeke', phone: '+234 806 551 9087', paidAmount: 85000, method: 'Online Gateway (Paystack)', date: '12 Dec 2026' },
  { name: 'Uche Nnamdi', className: 'Primary 5', guardian: 'Mr. Kingsley Nnamdi', phone: '+234 814 220 7183', paidAmount: 40000, method: 'Bank Transfer', date: '29 Nov 2026' },
  { name: 'Ada Igwe', className: 'Primary 3', guardian: 'Mrs. Evelyn Igwe', phone: '+234 802 994 1209', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Abdulwahab Lawal', className: 'Primary 2', guardian: 'Mr. Tajudeen Lawal', phone: '+234 803 550 8821', paidAmount: 42500, method: 'POS Terminal', date: '05 Dec 2026' },
  { name: 'Olamide Ogunleye', className: 'Primary 4', guardian: 'Mrs. Tolani Ogunleye', phone: '+234 809 661 4402', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Adaobi Nwankwo', className: 'Primary 5', guardian: 'Mr. Felix Nwankwo', phone: '+234 812 319 7045', paidAmount: 85000, method: 'Bank Transfer', date: '11 Dec 2026' },
  { name: 'Yusuf Hassan', className: 'Primary 3', guardian: 'Alhaji Suleiman Hassan', phone: '+234 805 771 2098', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Ilyas Baasit', className: 'Primary 2', guardian: 'Mr. Rasheed Baasit', phone: '+234 806 402 9182', paidAmount: 35000, method: 'Cash', date: '30 Nov 2026' },
  { name: 'Abdullateef Muhammad', className: 'Primary 4', guardian: 'Mrs. Halima Muhammad', phone: '+234 809 813 5509', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Zainab Mohammed', className: 'Primary 5', guardian: 'Mr. Ibrahim Mohammed', phone: '+234 813 449 2017', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Somtochukwu Adeleke', className: 'Primary 3', guardian: 'Mrs. Clara Adeleke', phone: '+234 706 218 9044', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Naffisat Salaudeen', className: 'Primary 2', guardian: 'Mr. Kamoru Salaudeen', phone: '+234 802 673 1185', paidAmount: 85000, method: 'Online Gateway (Paystack)', date: '10 Dec 2026' },
  { name: 'Adebisi Zainab', className: 'Primary 4', guardian: 'Mr. Kayode Adebisi', phone: '+234 803 901 4476', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Emmanuel Eseyin', className: 'Primary 5', guardian: 'Mrs. Rose Eseyin', phone: '+234 809 224 8830', paidAmount: 0, method: 'Bank Transfer', date: 'Pending' },
  { name: 'Chidera Onyeka', className: 'Primary 3', guardian: 'Mr. Anthony Onyeka', phone: '+234 812 880 1249', paidAmount: 50000, method: 'Bank Transfer', date: '06 Dec 2026' },
  { name: 'Mariam Danjuma', className: 'Primary 2', guardian: 'Mallam Bello Danjuma', phone: '+234 805 112 6734', paidAmount: 85000, method: 'POS Terminal', date: '09 Dec 2026' },
  { name: 'Tobiloba Ajayi', className: 'Primary 4', guardian: 'Mr. Femi Ajayi', phone: '+234 806 940 3128', paidAmount: 45000, method: 'Bank Transfer', date: '02 Dec 2026' },
  { name: 'Hauwa Abubakar', className: 'Primary 5', guardian: 'Mrs. Aisha Abubakar', phone: '+234 814 605 2291', paidAmount: 85000, method: 'Online Gateway (Paystack)', date: '13 Dec 2026' },
]

const INITIAL_ROSTER = THIRTY_STUDENTS.map((person, index) => ({
  id: `RC-${String(101 + index).padStart(3, '0')}`,
  name: person.name,
  className: person.className,
  guardian: person.guardian,
  phone: person.phone,
  billed: 85000,
  paidAmount: person.paidAmount,
  items: DEFAULT_ITEMS,
  transactions:
    person.paidAmount > 0
      ? [
          {
            receiptNo: `RCT-2026-${String(700 + index).padStart(4, '0')}`,
            date: person.date,
            method: person.method,
            reference: `REF-${51000 + index}`,
            amount: person.paidAmount,
          },
        ]
      : [],
}))

const formatNaira = (amount) => `₦${Number(amount || 0).toLocaleString('en-NG')}`

export default function FeesPage({
  initialSelectedId,
  onRecordBalance,
  onBack,
}) {
  const [students, setStudents] = useState(INITIAL_ROSTER)
  const [activeTab, setActiveTab] = useState('structure') // 'structure' | 'ledger' | 'history'
  const [selectedClass, setSelectedClass] = useState('All Classes')
  const [selectedId, setSelectedId] = useState(initialSelectedId || INITIAL_ROSTER[1].id)
  const [draftItems, setDraftItems] = useState(DEFAULT_ITEMS)
  const [paymentAmount, setPaymentAmount] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer')
  const [paymentRef, setPaymentRef] = useState('')
  const [portalLive, setPortalLive] = useState(true)
  const [activeReceipt, setActiveReceipt] = useState(null)
  const [notice, setNotice] = useState('')

  const visibleStudents = useMemo(() => {
    if (selectedClass === 'All Classes') return students
    return students.filter((s) => s.className === selectedClass)
  }, [students, selectedClass])

  const activeStudent = useMemo(() => {
    const inClass = visibleStudents.find((s) => s.id === selectedId)
    return inClass || visibleStudents[0] || students[0]
  }, [visibleStudents, students, selectedId])

  const stats = useMemo(() => {
    const charged = visibleStudents.reduce((sum, s) => sum + s.billed, 0)
    const paid = visibleStudents.reduce((sum, s) => sum + s.paidAmount, 0)
    const owing = Math.max(charged - paid, 0)
    const totalStudents = visibleStudents.length
    const fullyPaid = visibleStudents.filter((s) => s.paidAmount >= s.billed).length
    const partPaid = visibleStudents.filter(
      (s) => s.paidAmount > 0 && s.paidAmount < s.billed
    ).length
    const unpaid = visibleStudents.filter((s) => s.paidAmount === 0).length
    const collectionRate = charged > 0 ? Math.round((paid / charged) * 100) : 0

    return {
      charged,
      paid,
      owing,
      totalStudents,
      fullyPaid,
      partPaid,
      unpaid,
      collectionRate,
    }
  }, [visibleStudents])

  const allTransactions = useMemo(() => {
    return students.flatMap((student) =>
      student.transactions.map((tx) => ({
        ...tx,
        studentId: student.id,
        studentName: student.name,
        className: student.className,
      }))
    )
  }, [students])

  const studentBalance = Math.max(
    (activeStudent?.billed || 0) - (activeStudent?.paidAmount || 0),
    0
  )

  const studentClearance = activeStudent?.billed
    ? Math.min(100, Math.round((activeStudent.paidAmount / activeStudent.billed) * 100))
    : 0

  const draftTotal = useMemo(
    () => draftItems.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [draftItems]
  )

  const handleApplyStructure = (e) => {
    e.preventDefault()
    if (draftTotal <= 0) return

    setStudents((prev) =>
      prev.map((student) => {
        const matches =
          selectedClass === 'All Classes' || student.className === selectedClass
        if (!matches) return student
        return {
          ...student,
          billed: draftTotal,
          items: draftItems.map((item) => ({
            ...item,
            amount: Number(item.amount || 0),
          })),
        }
      })
    )

    setNotice(
      `Applied ${formatNaira(draftTotal)} fee structure to ${
        selectedClass === 'All Classes' ? 'all 30 students' : selectedClass
      }.`
    )
  }

  const handleRecordPayment = (e) => {
    e.preventDefault()
    if (!activeStudent || studentBalance <= 0) return

    const entered = Number(paymentAmount)
    const amountToPost =
      !paymentAmount || Number.isNaN(entered) || entered <= 0
        ? studentBalance
        : Math.min(entered, studentBalance)

    const receiptNo = `RCT-2026-${Math.floor(1000 + Math.random() * 9000)}`
    const newTx = {
      receiptNo,
      date: '16 Dec 2026',
      method: paymentMethod,
      reference:
        paymentRef.trim() ||
        `${paymentMethod === 'POS Terminal' ? 'POS' : 'TRF'}-${Math.floor(
          100000 + Math.random() * 900000
        )}`,
      amount: amountToPost,
    }

    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== activeStudent.id) return student
        return {
          ...student,
          paidAmount: student.paidAmount + amountToPost,
          transactions: [newTx, ...student.transactions],
        }
      })
    )

    if (amountToPost >= studentBalance && onRecordBalance) {
      onRecordBalance(activeStudent.id)
    }

    setPaymentAmount('')
    setPaymentRef('')
    setActiveReceipt({ student: activeStudent, transaction: newTx })
    setNotice(
      `Recorded ${formatNaira(amountToPost)} for ${activeStudent.name} (${receiptNo}).`
    )
  }

  if (!activeStudent) return null

  return (
    <div className="space-y-6">
      {/* Fees Header + 3 Tabs */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                ← Back
              </button>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                  Fees
                </h2>
                <button
                  type="button"
                  onClick={() => setPortalLive((prev) => !prev)}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition ${
                    portalLive
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {portalLive ? '✓ Live on Parent Portals' : 'Hidden from Portals'}
                </button>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                First Term · 2026/2027 Academic Session · Royal Crest International
                School
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('ledger')}
            className="rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-blue-800"
          >
            + Record payment
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {[
            { id: 'structure', label: 'Fee Structure' },
            { id: 'ledger', label: 'Fee Ledger' },
            { id: 'history', label: 'Payment History' },
          ].map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-blue-700 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </section>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            className="ml-4 text-xs font-semibold text-emerald-700 hover:text-emerald-950"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Column + Quick Stats & Workflow */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Charged / Paid / Owing */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
              <p className="text-xs font-medium text-slate-500">Charged</p>
              <p className="mt-1 text-2xl font-bold text-slate-950">
                {formatNaira(stats.charged)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
              <p className="text-xs font-medium text-emerald-700">Paid</p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">
                {formatNaira(stats.paid)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
              <p className="text-xs font-medium text-amber-700">Owing</p>
              <p className="mt-1 text-2xl font-bold text-amber-700">
                {formatNaira(stats.owing)}
              </p>
            </div>
          </div>

          {activeTab === 'structure' && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    Fee Structure
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Set once → applies to pupils in the selected class
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Class:
                  </span>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-700 focus:bg-white focus:outline-none"
                  >
                    {CLASSES.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <form onSubmit={handleApplyStructure} className="mt-4 space-y-4">
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                  {draftItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                    >
                      <span className="font-medium text-slate-800">
                        {item.label}
                      </span>
                      <input
                        type="number"
                        min="0"
                        value={item.amount}
                        onChange={(e) => {
                          const val = Number(e.target.value)
                          setDraftItems((prev) =>
                            prev.map((row) =>
                              row.id === item.id ? { ...row, amount: val } : row
                            )
                          )
                        }}
                        className="w-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-right font-semibold text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  ))}
                  <div className="flex items-center justify-between bg-slate-50 px-4 py-3 text-sm font-bold text-slate-950">
                    <span>Total Term Charge</span>
                    <span>{formatNaira(draftTotal)}</span>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDraftItems(DEFAULT_ITEMS)}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    Apply to {selectedClass}
                  </button>
                </div>
              </form>
            </section>
          )}

          {activeTab === 'ledger' && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
                {CLASSES.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setSelectedClass(cls)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      selectedClass === cls
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex max-h-36 flex-wrap gap-2 overflow-y-auto pr-1">
                {visibleStudents.map((student) => {
                  const isSelected = student.id === activeStudent.id
                  const due = Math.max(student.billed - student.paidAmount, 0)
                  return (
                    <button
                      key={student.id}
                      type="button"
                      onClick={() => setSelectedId(student.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{student.name}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : due === 0
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {due === 0 ? 'Paid' : `Due ${formatNaira(due)}`}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50/50 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-950">
                        {activeStudent.name}
                      </h3>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                        {activeStudent.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          studentBalance === 0
                            ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                            : 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20'
                        }`}
                      >
                        {studentBalance === 0 ? 'Cleared' : 'Balance Due'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {activeStudent.className} • Guardian: {activeStudent.guardian} (
                      {activeStudent.phone})
                    </p>
                  </div>

                  <div className="text-right text-xs">
                    <p className="text-slate-400">Clearance</p>
                    <p className="text-sm font-bold text-slate-900">
                      {studentClearance}% paid
                    </p>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${studentClearance}%` }}
                  />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="text-[11px] font-medium text-slate-500">
                      Total Billed
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-950">
                      {formatNaira(activeStudent.billed)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="text-[11px] font-medium text-emerald-700">
                      Total Paid
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-emerald-700">
                      {formatNaira(activeStudent.paidAmount)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="text-[11px] font-medium text-amber-700">
                      Balance Due
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-amber-700">
                      {formatNaira(studentBalance)}
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleRecordPayment}
                  className="mt-5 grid gap-3 border-t border-slate-200/80 pt-4 sm:grid-cols-3"
                >
                  <div>
                    <label className="block text-xs font-medium text-slate-600">
                      Amount (₦)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={studentBalance || undefined}
                      disabled={studentBalance === 0}
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder={studentBalance > 0 ? String(studentBalance) : '0'}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600">
                      Payment Channel
                    </label>
                    <select
                      disabled={studentBalance === 0}
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none disabled:opacity-50"
                    >
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="POS Terminal">POS Terminal</option>
                      <option value="Online Gateway (Paystack)">
                        Online Gateway (Paystack)
                      </option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600">
                      Reference (Optional)
                    </label>
                    <input
                      type="text"
                      disabled={studentBalance === 0}
                      value={paymentRef}
                      onChange={(e) => setPaymentRef(e.target.value)}
                      placeholder="e.g. TRF-559120"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none disabled:opacity-50"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      disabled={studentBalance === 0}
                      className="w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      {studentBalance === 0
                        ? 'Account Fully Settled'
                        : 'Post Payment & Generate Receipt'}
                    </button>
                  </div>
                </form>
              </div>
            </section>
          )}

          {activeTab === 'history' && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    Payment History
                  </h3>
                  <p className="text-xs text-slate-500">
                    Posted receipts and payment references
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {allTransactions.length} receipt(s)
                </span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <tr>
                      <th className="py-2.5 pr-3 font-semibold">Receipt</th>
                      <th className="px-3 py-2.5 font-semibold">Pupil</th>
                      <th className="px-3 py-2.5 font-semibold">Channel</th>
                      <th className="px-3 py-2.5 font-semibold">Amount</th>
                      <th className="py-2.5 pl-3 text-right font-semibold">
                        Slip
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allTransactions.map((tx) => (
                      <tr key={tx.receiptNo} className="hover:bg-slate-50/70">
                        <td className="py-3.5 pr-3">
                          <div className="font-semibold text-slate-900">
                            {tx.receiptNo}
                          </div>
                          <div className="text-xs text-slate-400">{tx.date}</div>
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="font-medium text-slate-800">
                            {tx.studentName}
                          </div>
                          <div className="text-xs text-slate-400">
                            {tx.className}
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-slate-600">
                          {tx.method}
                        </td>
                        <td className="px-3 py-3.5 font-semibold text-emerald-700">
                          {formatNaira(tx.amount)}
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              const found = students.find(
                                (s) => s.id === tx.studentId
                              )
                              if (found) {
                                setActiveReceipt({ student: found, transaction: tx })
                              }
                            }}
                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            View receipt
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>

        {/* Quick stats + Workflow */}
        <aside className="space-y-6 lg:col-span-4">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-950">Quick stats</h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Total students</dt>
                <dd className="font-bold text-slate-900">
                  {stats.totalStudents}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Fully paid</dt>
                <dd className="font-semibold text-emerald-700">
                  {stats.fullyPaid}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Part paid</dt>
                <dd className="font-semibold text-amber-700">
                  {stats.partPaid}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Unpaid</dt>
                <dd className="font-semibold text-slate-700">{stats.unpaid}</dd>
              </div>
              <div className="border-t border-slate-100 pt-2.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">Collection rate</span>
                  <span className="text-slate-900">{stats.collectionRate}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${stats.collectionRate}%` }}
                  />
                </div>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-950">Workflow</h3>
            <ol className="mt-3.5 space-y-3 text-xs text-slate-600">
              <li className="flex gap-2.5">
                <span className="font-bold text-blue-700">1.</span>
                <span>
                  <strong className="text-slate-800">Set fee structure</strong> per
                  class in the <em>Fee Structure</em> tab
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-bold text-blue-700">2.</span>
                <span>
                  <strong className="text-slate-800">Select a pupil</strong> in the{' '}
                  <em>Fee Ledger</em> tab to inspect billed vs. paid balance
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-bold text-blue-700">3.</span>
                <span>
                  <strong className="text-slate-800">Record payments</strong> as
                  they come in and generate receipts
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-bold text-blue-700">4.</span>
                <span>
                  <strong className="text-slate-800">Send reminders</strong> or
                  review <em>Payment History</em> for reconciliation
                </span>
              </li>
            </ol>
          </section>
        </aside>
      </div>

      {activeReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Payment Receipt"
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                  Royal Crest International School
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-slate-950">
                  Official Fee Receipt
                </h3>
                <p className="text-xs text-slate-500">
                  {activeReceipt.transaction.receiptNo} •{' '}
                  {activeReceipt.transaction.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveReceipt(null)}
                className="rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Pupil</dt>
                <dd className="font-semibold text-slate-900">
                  {activeReceipt.student.name} ({activeReceipt.student.id})
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Class</dt>
                <dd className="text-slate-800">
                  {activeReceipt.student.className}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Payment Channel</dt>
                <dd className="text-slate-800">
                  {activeReceipt.transaction.method}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Reference</dt>
                <dd className="font-mono text-xs text-slate-700">
                  {activeReceipt.transaction.reference}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3">
                <dt className="font-semibold text-slate-800">Amount Paid</dt>
                <dd className="text-base font-bold text-emerald-700">
                  {formatNaira(activeReceipt.transaction.amount)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Print Receipt
              </button>
              <button
                type="button"
                onClick={() => setActiveReceipt(null)}
                className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}