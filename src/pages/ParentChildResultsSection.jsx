import { useEffect, useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

const DEMO_WARD_PROFILES = [
  { id: 'STU-003', fullName: 'Amina Yusuf', className: 'Primary 1' },
  { id: 'STU-004', fullName: 'Daniel Adeyemi', className: 'Primary 2' },
  { id: 'STU-005', fullName: 'Zara Ibrahim', className: 'Primary 3' },
  { id: 'STU-006', fullName: 'Samuel Okafor', className: 'Primary 4' },
  { id: 'STU-007', fullName: 'Maryam Bello', className: 'Primary 5' },
  { id: 'STU-008A', fullName: 'David Eze', className: 'Primary 6' },
  { id: 'STU-009A', fullName: 'Esther Mohammed', className: 'JSS 1' },
  { id: 'STU-010A', fullName: 'Emmanuel Okonkwo', className: 'JSS 2' },
  { id: 'STU-011A', fullName: 'Fatima Abdullahi', className: 'JSS 3' },
  { id: 'STU-012A', fullName: 'Chinedu Nwosu', className: 'SS 1' },
  { id: 'STU-013A', fullName: 'Grace Adebayo', className: 'SS 2' },
  { id: 'STU-014A', fullName: 'Ibrahim Suleiman', className: 'SS 3' },
  { id: 'STU-015A', fullName: 'Blessing Ojo', className: 'Primary 4' },
]

function calculateReportGrade(total) {
  if (total >= 75) return 'A'
  if (total >= 65) return 'B'
  if (total >= 50) return 'C'
  if (total >= 45) return 'D'
  return 'F'
}

function getOrdinal(number) {
  const remainder = number % 100
  if (remainder >= 11 && remainder <= 13) return `${number}th`

  switch (number % 10) {
    case 1:
      return `${number}st`
    case 2:
      return `${number}nd`
    case 3:
      return `${number}rd`
    default:
      return `${number}th`
  }
}

function getDemoSubjects(className, wardIndex, termNumber) {
  let subjectNames

  if (className.startsWith('Primary')) {
    subjectNames = [
      'Mathematics',
      'English Studies',
      'Basic Science',
      'Social Studies',
    ]
  } else if (className.startsWith('JSS')) {
    subjectNames = [
      'Mathematics',
      'English Language',
      'Basic Science & Tech',
      'Business Studies',
    ]
  } else {
    subjectNames = [
      'Mathematics',
      'English Language',
      'Physics',
      'Chemistry',
      'Biology',
    ]
  }

  return subjectNames.map((name, subjectIndex) => {
    const ca =
      23 + ((wardIndex * 7 + subjectIndex * 5 + termNumber * 3) % 18)
    const exam =
      30 + ((wardIndex * 11 + subjectIndex * 7 + termNumber * 5) % 31)
    const total = ca + exam

    return {
      name,
      ca,
      exam,
      remark:
        total >= 75
          ? 'Very Good'
          : total >= 60
            ? 'Good'
            : 'Keep practising',
    }
  })
}

function getDemoTerm(ward, wardIndex, termNumber) {
  const subjects = getDemoSubjects(ward.className, wardIndex, termNumber)
  const average =
    subjects.reduce((sum, subject) => sum + subject.ca + subject.exam, 0) /
    subjects.length
  const position = ((wardIndex + termNumber) % 20) + 1

  return {
    position: `${getOrdinal(position)} of 30`,
    attendance: `${52 + ((wardIndex * 3 + termNumber) % 9)} / 60 days`,
    formTeacherRemark:
      average >= 75
        ? 'Strong progress this term. Continue the excellent effort.'
        : 'Good progress this term. Regular practice will support further improvement.',
    principalRemark:
      'Keep building confidence, consistency, and a positive attitude to learning.',
    subjects,
  }
}

const DEMO_WARDS = DEMO_WARD_PROFILES.map((ward, index) => ({
  ...ward,
  isDemo: true,
  terms: {
    '2026/2027 • 1st Term': getDemoTerm(ward, index, 1),
    '2026/2027 • 2nd Term': getDemoTerm(ward, index, 2),
  },
}))

const DEFAULT_PARENT_RESULTS = [
  {
    parentId: 'PAR-001',
    guardianName: 'Engr. Emeka Okafor',
    phone: '0805 987 6543',
    email: 'emeka.okafor@shell.com',
    children: [
      {
        id: 'STU-012',
        fullName: 'Kelechi Praise Okafor',
        className: 'SS 1',
        terms: {
          '2026/2027 • 1st Term': {
            position: '3rd of 34',
            attendance: '56 / 60 days',
            formTeacherRemark:
              'Strong analytical performance in sciences and mathematics. Keep up the steady focus.',
            principalRemark:
              'Commendable start to SS 1. Encouraged to participate more in school debates.',
            subjects: [
              { name: 'Mathematics', ca: 34, exam: 52, remark: 'Excellent' },
              { name: 'English Language', ca: 31, exam: 47, remark: 'Very Good' },
              { name: 'Physics', ca: 33, exam: 49, remark: 'Very Good' },
              { name: 'Chemistry', ca: 30, exam: 46, remark: 'Good' },
              { name: 'Biology', ca: 32, exam: 48, remark: 'Very Good' },
            ],
          },
          '2026/2027 • 2nd Term': {
            position: '2nd of 34',
            attendance: '58 / 60 days',
            formTeacherRemark:
              'Improved even further across core subjects with neat lab notes.',
            principalRemark:
              'Consistent academic excellence. Keep setting the pace.',
            subjects: [
              { name: 'Mathematics', ca: 36, exam: 54, remark: 'Distinction' },
              { name: 'English Language', ca: 32, exam: 49, remark: 'Very Good' },
              { name: 'Physics', ca: 34, exam: 51, remark: 'Excellent' },
              { name: 'Chemistry', ca: 31, exam: 47, remark: 'Very Good' },
              { name: 'Biology', ca: 33, exam: 50, remark: 'Excellent' },
            ],
          },
        },
      },
      {
        id: 'STU-028',
        fullName: 'Chidinma Okafor',
        className: 'Primary 4',
        terms: {
          '2026/2027 • 1st Term': {
            position: '2nd of 28',
            attendance: '58 / 60 days',
            formTeacherRemark:
              'Cheerful, attentive in class, and consistent with homework submissions.',
            principalRemark:
              'A delight to have in Primary 4. Continue reading widely at home.',
            subjects: [
              { name: 'Mathematics', ca: 36, exam: 54, remark: 'Distinction' },
              { name: 'English Studies', ca: 35, exam: 51, remark: 'Excellent' },
              { name: 'Basic Science', ca: 34, exam: 49, remark: 'Very Good' },
              { name: 'Social Studies', ca: 33, exam: 47, remark: 'Very Good' },
            ],
          },
        },
      },
      ...DEMO_WARDS,
    ],
  },
  {
    parentId: 'PAR-002',
    guardianName: 'Alhaji Ibrahim Mohammed',
    phone: '0818 234 5678',
    email: 'i.mohammed@investcorp.ng',
    children: [
      {
        id: 'STU-019',
        fullName: 'Zainab Amina Mohammed',
        className: 'Primary 4',
        terms: {
          '2026/2027 • 1st Term': {
            position: '5th of 28',
            attendance: '54 / 60 days',
            formTeacherRemark:
              'Good grasp of core topics; extra practice in mental math will boost scores further.',
            principalRemark:
              'Steady progress this term. Continue practising regularly and participating in class.',
            subjects: [
              { name: 'Mathematics', ca: 29, exam: 44, remark: 'Good' },
              { name: 'English Studies', ca: 34, exam: 50, remark: 'Very Good' },
              { name: 'Basic Science', ca: 31, exam: 45, remark: 'Good' },
              { name: 'Civic Education', ca: 35, exam: 52, remark: 'Excellent' },
            ],
          },
        },
      },
    ],
  },
  {
    parentId: 'PAR-003',
    guardianName: 'Mr. Okon',
    phone: '0803 000 0000',
    email: 'okon.family@gmail.com',
    children: [
      {
        id: 'STU-008',
        fullName: 'Ifeoma Okon',
        className: 'Primary 4',
        terms: {
          '2026/2027 • 1st Term': {
            position: '6th of 28',
            attendance: '55 / 60 days',
            formTeacherRemark:
              'Polite, cooperative with classmates, and showing steady improvement.',
            principalRemark:
              'Good term performance. Encourage daily reading practice.',
            subjects: [
              { name: 'Mathematics', ca: 30, exam: 45, remark: 'Good' },
              { name: 'English Studies', ca: 32, exam: 48, remark: 'Very Good' },
              { name: 'Basic Science', ca: 30, exam: 46, remark: 'Good' },
              { name: 'Social Studies', ca: 31, exam: 47, remark: 'Very Good' },
            ],
          },
        },
      },
    ],
  },
  {
    parentId: 'PAR-004',
    guardianName: 'Dr. Babatunde Adeleke',
    phone: '0803 456 7890',
    email: 'babatunde.adeleke@gmail.com',
    children: [
      {
        id: 'STU-014',
        fullName: 'Somtochukwu Daniel Adeleke',
        className: 'JSS 1',
        terms: {
          '2026/2027 • 1st Term': {
            position: '1st of 32',
            attendance: '59 / 60 days',
            formTeacherRemark:
              'Top of the class with strong discipline and leadership qualities.',
            principalRemark:
              'Outstanding academic start in JSS 1. Keep leading by example.',
            subjects: [
              { name: 'Mathematics', ca: 37, exam: 55, remark: 'Distinction' },
              { name: 'English Language', ca: 34, exam: 50, remark: 'Very Good' },
              { name: 'Basic Science & Tech', ca: 35, exam: 52, remark: 'Excellent' },
              { name: 'Business Studies', ca: 33, exam: 48, remark: 'Very Good' },
            ],
          },
        },
      },
    ],
  },
]

function normalize(value) {
  return String(value || '').trim().toLowerCase()
}

export default function ParentChildResultsSection({
  parent = null,
  records = DEFAULT_PARENT_RESULTS,
}) {
  const parentRecord = useMemo(() => {
    if (!parent) return records[0] || null

    const parentName = parent.name || parent.displayName || ''
    const parentEmail = normalize(parent.email)
    const parentId = parent.parentId || parent.id

    const matchedRecord = records.find(
      (record) =>
        (parentId && record.parentId === parentId) ||
        (parentName &&
          normalize(record.guardianName) === normalize(parentName)) ||
        (parentEmail && normalize(record.email) === parentEmail),
    )

    if (matchedRecord) return matchedRecord

    return {
      parentId: parentId || 'PARENT',
      guardianName: parentName || 'Parent',
      children: (parent.wards || []).map((ward, index) => ({
        id: ward.id || `WARD-${index + 1}`,
        fullName: ward.fullName || ward.name || 'Student',
        className: ward.className || 'Class not provided',
        terms: ward.terms || {},
      })),
    }
  }, [parent, records])

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedChildId, setSelectedChildId] = useState('')

  const matchingChildren = useMemo(() => {
    const children = parentRecord?.children || []
    const query = normalize(searchQuery)

    if (!query) return children

    return children.filter((child) =>
      [child.fullName, child.className, child.id].some((value) =>
        normalize(value).includes(query),
      ),
    )
  }, [parentRecord, searchQuery])

  const activeChild =
    matchingChildren.find((child) => child.id === selectedChildId) ||
    matchingChildren[0] ||
    null

  useEffect(() => {
    if (activeChild?.id && activeChild.id !== selectedChildId) {
      setSelectedChildId(activeChild.id)
    }
  }, [activeChild, selectedChildId])

  const availableTerms = useMemo(
    () => Object.keys(activeChild?.terms || {}),
    [activeChild],
  )

  const [selectedTerm, setSelectedTerm] = useState('')

  useEffect(() => {
    if (!availableTerms.length) {
      setSelectedTerm('')
      return
    }

    if (!availableTerms.includes(selectedTerm)) {
      setSelectedTerm(availableTerms[0])
    }
  }, [availableTerms, selectedTerm])

  const currentSheet = activeChild?.terms?.[selectedTerm]

  const computedSubjects = useMemo(
    () =>
      (currentSheet?.subjects || []).map((subject) => {
        const total = Number(subject.ca || 0) + Number(subject.exam || 0)

        return {
          ...subject,
          total,
          grade: calculateReportGrade(total),
        }
      }),
    [currentSheet],
  )

  const termAverage = useMemo(() => {
    if (!computedSubjects.length) return '0.0'

    const total = computedSubjects.reduce(
      (sum, subject) => sum + subject.total,
      0,
    )

    return (total / computedSubjects.length).toFixed(1)
  }, [computedSubjects])

  if (!parentRecord) {
    return (
      <EmptyState message="No parent account is linked to this portal yet. Please contact the school office." />
    )
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-900">
            Parent portal
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-slate-950">
            My Children &amp; Results
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Search by your child’s name, class, or student ID, then select them
            to view their academic performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          disabled={!currentSheet}
          className="w-fit rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Print / Save result
        </button>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-semibold text-slate-900">Children’s profiles</h2>
            <p className="mt-1 text-sm text-slate-500">
              {parentRecord.guardianName}
              {parentRecord.children?.length
                ? ` · ${parentRecord.children.length} ${
                    parentRecord.children.length === 1 ? 'child' : 'children'
                  } linked`
                : ''}
            </p>
          </div>

          <label className="relative block w-full sm:max-w-sm">
            <span className="sr-only">
              Search child by name, class, or student ID
            </span>
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name, class, or student ID"
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
            />
          </label>
        </div>

        <p className="mt-4 text-xs text-slate-500" aria-live="polite">
          Showing {matchingChildren.length} of {parentRecord.children?.length || 0}{' '}
          children
        </p>

        {matchingChildren.length > 0 ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matchingChildren.map((child) => {
              const selected = activeChild?.id === child.id

              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => setSelectedChildId(child.id)}
                  aria-pressed={selected}
                  className={`rounded-lg border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                    selected
                      ? 'border-blue-900 bg-blue-50 ring-2 ring-blue-100'
                      : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="block font-semibold text-slate-950">
                    {child.fullName}
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">
                    {child.className}
                  </span>
                  <span className="mt-3 block text-xs text-slate-500">
                    Student ID: {child.id}
                  </span>
                  <span
                    className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      selected
                        ? 'bg-blue-900 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {selected ? 'Report selected' : 'View report'}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            {parentRecord.children?.length
              ? 'No child matches that name, class, or student ID.'
              : 'No children are linked to this parent account yet. Please contact the school office.'}
          </p>
        )}
      </section>

      {activeChild && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-900">
                  Student performance
                </p>
                {activeChild.isDemo && (
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                    Sample report
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-slate-950">
                {activeChild.fullName}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {activeChild.className} · Student ID: {activeChild.id}
              </p>
            </div>

            {availableTerms.length > 0 && (
              <label className="text-sm font-semibold text-slate-700">
                Academic term
                <select
                  value={selectedTerm}
                  onChange={(event) => setSelectedTerm(event.target.value)}
                  className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100 sm:min-w-56"
                >
                  {availableTerms.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          {!currentSheet ? (
            <p className="mt-5 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              No results have been published for this child yet. Please check
              again later or contact the school office.
            </p>
          ) : (
            <>
              {activeChild.isDemo && (
                <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                  These are sample scores for demonstration. Official results
                  should come from the school’s records.
                </p>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <Metric label="Term average" value={`${termAverage}%`} />
                <Metric
                  label="Overall grade"
                  value={calculateReportGrade(Number(termAverage))}
                />
                <Metric label="Class position" value={currentSheet.position} />
                <Metric label="Attendance" value={currentSheet.attendance} />
              </div>

              <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Subject</th>
                      <th className="px-4 py-3 text-right font-semibold">CA (40)</th>
                      <th className="px-4 py-3 text-right font-semibold">Exam (60)</th>
                      <th className="px-4 py-3 text-right font-semibold">Total</th>
                      <th className="px-4 py-3 text-center font-semibold">Grade</th>
                      <th className="px-4 py-3 font-semibold">Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {computedSubjects.map((subject) => (
                      <tr key={subject.name} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {subject.name}
                        </td>
                        <td className="px-4 py-3 text-right text-slate-700">
                          {subject.ca}
                        </td>
                        <td className="px-4 py-3 text-right text-slate-700">
                          {subject.exam}
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-slate-900">
                          {subject.total}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-900">
                            {subject.grade}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {subject.remark}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <RemarkCard
                  title="Form teacher’s remark"
                  text={currentSheet.formTeacherRemark}
                />
                <RemarkCard
                  title="Principal’s remark"
                  text={currentSheet.principalRemark}
                />
              </div>
            </>
          )}
        </section>
      )}
    </section>
  )
}

function Metric({ label, value }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-2 break-words text-lg font-bold text-slate-950">
        {value || '—'}
      </p>
    </article>
  )
}

function RemarkCard({ title, text }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        {text || 'No remark provided.'}
      </p>
    </article>
  )
}

function EmptyState({ message }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
      {message}
    </section>
  )
}