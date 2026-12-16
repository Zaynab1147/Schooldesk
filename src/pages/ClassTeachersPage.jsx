import { useEffect, useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'

const STORAGE_KEY = 'royal-crest-class-directory-v1'
const UPDATE_EVENT = 'royal-crest-class-directory-updated'

// These are sample names and class sizes. The admin can edit them in the portal.
const SAMPLE_CLASSES = [
  { id: 'primary-1', className: 'Primary 1', level: 'primary', classTeacher: 'Mrs. Amina Bello', studentCount: 24, subjects: [] },
  { id: 'primary-2', className: 'Primary 2', level: 'primary', classTeacher: 'Mr. Chinedu Okafor', studentCount: 27, subjects: [] },
  { id: 'primary-3', className: 'Primary 3', level: 'primary', classTeacher: 'Mrs. Grace Adeyemi', studentCount: 25, subjects: [] },
  { id: 'primary-4', className: 'Primary 4', level: 'primary', classTeacher: 'Mr. Samuel Eze', studentCount: 28, subjects: [] },
  { id: 'primary-5', className: 'Primary 5', level: 'primary', classTeacher: 'Mrs. Maryam Yusuf', studentCount: 22, subjects: [] },
  { id: 'jss-1', className: 'JSS 1', level: 'secondary', classTeacher: '', studentCount: 31, subjects: [{ name: 'Mathematics', teacher: 'Mr. Tunde Bakare' }, { name: 'English Language', teacher: 'Mrs. Esther Nwosu' }, { name: 'Basic Science', teacher: 'Mr. David Ojo' }, { name: 'Social Studies', teacher: 'Mrs. Hadiza Musa' }, { name: 'Civic Education', teacher: 'Mrs. Ruth Okonkwo' }] },
  { id: 'jss-2', className: 'JSS 2', level: 'secondary', classTeacher: '', studentCount: 29, subjects: [{ name: 'Mathematics', teacher: 'Mrs. Folake Adebayo' }, { name: 'English Language', teacher: 'Mr. Peter Eze' }, { name: 'Basic Science', teacher: 'Mrs. Zainab Ibrahim' }, { name: 'Social Studies', teacher: 'Mr. Emeka Nwankwo' }, { name: 'Civic Education', teacher: 'Mrs. Helen Bello' }] },
  { id: 'jss-3', className: 'JSS 3', level: 'secondary', classTeacher: '', studentCount: 26, subjects: [{ name: 'Mathematics', teacher: 'Mr. Ibrahim Lawal' }, { name: 'English Language', teacher: 'Mrs. Ngozi Eze' }, { name: 'Basic Science', teacher: 'Mr. Kunle Adeola' }, { name: 'Social Studies', teacher: 'Mrs. Fatima Abdullahi' }, { name: 'Civic Education', teacher: 'Mr. Michael Okafor' }] },
  { id: 'ss-1', className: 'SS 1', level: 'secondary', classTeacher: '', studentCount: 24, subjects: [{ name: 'Mathematics', teacher: 'Mr. Joseph Ojo' }, { name: 'English Language', teacher: 'Mrs. Adaeze Nwosu' }, { name: 'Physics', teacher: 'Mr. Daniel Eze' }, { name: 'Chemistry', teacher: 'Mrs. Aisha Mohammed' }, { name: 'Biology', teacher: 'Mr. Chuka Okeke' }] },
  { id: 'ss-2', className: 'SS 2', level: 'secondary', classTeacher: '', studentCount: 21, subjects: [{ name: 'Mathematics', teacher: 'Mrs. Bisi Akinyemi' }, { name: 'English Language', teacher: 'Mr. Samuel Bello' }, { name: 'Physics', teacher: 'Mrs. Esther Okafor' }, { name: 'Chemistry', teacher: 'Mr. Yusuf Abdullahi' }, { name: 'Biology', teacher: 'Mrs. Chioma Eze' }] },
  { id: 'ss-3', className: 'SS 3', level: 'secondary', classTeacher: '', studentCount: 19, subjects: [{ name: 'Mathematics', teacher: 'Mr. Tunde Bakare' }, { name: 'English Language', teacher: 'Mrs. Grace Adeyemi' }, { name: 'Physics', teacher: 'Mr. Ibrahim Lawal' }, { name: 'Chemistry', teacher: 'Mrs. Zainab Ibrahim' }, { name: 'Biology', teacher: 'Mr. David Ojo' }] },
]

const EMPTY_FORM = {
  id: '',
  className: '',
  level: 'primary',
  classTeacher: '',
  studentCount: '',
  subjectsText: '',
}

function readClasses() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return SAMPLE_CLASSES
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : SAMPLE_CLASSES
  } catch {
    return SAMPLE_CLASSES
  }
}

function saveClasses(classes) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(classes))
  window.dispatchEvent(new Event(UPDATE_EVENT))
}

function makeClassId(className) {
  return className.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function parseSubjects(text) {
  return text
    .split('\n')
    .map((line) => line.split('|').map((value) => value.trim()))
    .filter(([name, teacher]) => name && teacher)
    .map(([name, teacher]) => ({ name, teacher }))
}

function subjectsToText(subjects = []) {
  return subjects.map(({ name, teacher }) => `${name} | ${teacher}`).join('\n')
}

export default function ClassTeachersPage({ isAdmin = false }) {
  const [classes, setClasses] = useState(readClasses)
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState('all')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY_FORM)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const refresh = () => setClasses(readClasses())
    window.addEventListener('storage', refresh)
    window.addEventListener(UPDATE_EVENT, refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener(UPDATE_EVENT, refresh)
    }
  }, [])

  const visibleClasses = useMemo(() => {
    const query = search.trim().toLowerCase()
    return classes
      .filter((item) => level === 'all' || item.level === level)
      .filter((item) => {
        const subjects = (item.subjects || [])
          .map((subject) => `${subject.name} ${subject.teacher}`)
          .join(' ')
        return `${item.className} ${item.classTeacher || ''} ${subjects}`
          .toLowerCase()
          .includes(query)
      })
      .sort((a, b) => a.className.localeCompare(b.className, undefined, { numeric: true }))
  }, [classes, level, search])

  const primaryClasses = visibleClasses.filter((item) => item.level === 'primary')
  const secondaryClasses = visibleClasses.filter((item) => item.level === 'secondary')

  function startNewRecord() {
    setForm(EMPTY_FORM)
    setError('')
    setShowForm(true)
  }

  function startEditRecord(item) {
    setForm({
      id: item.id,
      className: item.className || '',
      level: item.level || 'primary',
      classTeacher: item.classTeacher || '',
      studentCount: String(item.studentCount ?? ''),
      subjectsText: subjectsToText(item.subjects),
    })
    setError('')
    setShowForm(true)
  }

  function saveRecord(event) {
    event.preventDefault()
    const className = form.className.trim()
    const studentCount = Number(form.studentCount)
    const subjects = form.level === 'secondary' ? parseSubjects(form.subjectsText) : []

    if (!className || !Number.isInteger(studentCount) || studentCount < 0) {
      setError('Enter a class name and a whole-number student count (zero or higher).')
      return
    }
    if (form.level === 'primary' && !form.classTeacher.trim()) {
      setError('Enter the primary class teacher’s name.')
      return
    }
    if (form.level === 'secondary' && subjects.length === 0) {
      setError('Add at least one subject and teacher. Use one row per subject: Subject | Teacher.')
      return
    }

    const id = form.id || makeClassId(className)
    const record = {
      id,
      className,
      level: form.level,
      classTeacher: form.level === 'primary' ? form.classTeacher.trim() : '',
      studentCount,
      subjects,
    }
    const nextClasses = form.id
      ? classes.map((item) => item.id === form.id ? record : item)
      : classes.some((item) => item.id === id)
        ? null
        : [...classes, record]

    if (!nextClasses) {
      setError('A record for this class already exists. Edit the existing record instead.')
      return
    }

    try {
      saveClasses(nextClasses)
      setClasses(nextClasses)
      setNotice(`${className} saved. The parent view now uses this updated directory.`)
      setError('')
      setForm(EMPTY_FORM)
      setShowForm(false)
    } catch {
      setError('Could not save in this browser. Check that browser storage is enabled.')
    }
  }

  function deleteRecord(item) {
    if (!window.confirm(`Delete the ${item.className} directory record?`)) return
    const nextClasses = classes.filter((record) => record.id !== item.id)
    try {
      saveClasses(nextClasses)
      setClasses(nextClasses)
      setNotice(`${item.className} record deleted.`)
      setError('')
    } catch {
      setError('Could not delete this record from browser storage.')
    }
  }

  function resetSampleRecords() {
    if (!window.confirm('Restore the sample teacher names and class sizes? This replaces your current directory in this browser.')) return
    try {
      const nextClasses = SAMPLE_CLASSES.map((item) => ({ ...item, subjects: [...item.subjects] }))
      saveClasses(nextClasses)
      setClasses(nextClasses)
      setNotice('Sample directory restored.')
      setError('')
    } catch {
      setError('Could not restore sample records in this browser.')
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-5 text-slate-800 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900 text-lg text-sky-300">
              <FontAwesomeIcon icon={faBook} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Royal Crest International School</p>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">Classes &amp; Teachers</h1>
            </div>
          </div>
          {isAdmin && (
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={resetSampleRecords} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Restore sample data</button>
              <button type="button" onClick={startNewRecord} className="rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Add class</button>
            </div>
          )}
        </header>

        {error && <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
        {notice && <p role="status" className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}

        {showForm && isAdmin && (
          <form onSubmit={saveRecord} className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="text-lg font-bold text-slate-950">{form.id ? 'Edit class record' : 'Add a class record'}</h2><p className="mt-1 text-sm text-slate-500">Saved records appear in the parent portal on this browser.</p></div>
              <button type="button" onClick={() => setShowForm(false)} className="text-sm font-semibold text-slate-500 hover:text-slate-900">Close</button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">Class name
                <input required value={form.className} onChange={(event) => setForm({ ...form, className: event.target.value })} placeholder="Primary 1, JSS 1, SS 1" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-700" />
              </label>
              <label className="text-sm font-semibold text-slate-700">School level
                <select value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-700"><option value="primary">Primary</option><option value="secondary">Secondary</option></select>
              </label>
              <label className="text-sm font-semibold text-slate-700">Number of students
                <input required type="number" min="0" step="1" value={form.studentCount} onChange={(event) => setForm({ ...form, studentCount: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-700" />
              </label>
              {form.level === 'primary' ? (
                <label className="text-sm font-semibold text-slate-700">Class teacher
                  <input required value={form.classTeacher} onChange={(event) => setForm({ ...form, classTeacher: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-700" />
                </label>
              ) : (
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Subjects and teachers
                  <textarea required rows="6" value={form.subjectsText} onChange={(event) => setForm({ ...form, subjectsText: event.target.value })} placeholder={'Mathematics | Mr. Example Teacher\nEnglish Language | Mrs. Example Teacher'} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-700" />
                  <span className="mt-1 block text-xs font-normal text-slate-500">Enter one subject per line in this format: Subject | Teacher</span>
                </label>
              )}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700">Cancel</button>
              <button type="submit" className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Save class</button>
            </div>
          </form>
        )}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 sm:grid-cols-[1fr_220px]">
            <label className="block text-sm font-semibold text-slate-700">Search by class, teacher, or subject
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="For example: Primary 4 or Mathematics" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100" />
            </label>
            <label className="block text-sm font-semibold text-slate-700">School level
              <select value={level} onChange={(event) => setLevel(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"><option value="all">All classes</option><option value="primary">Primary</option><option value="secondary">Secondary</option></select>
            </label>
          </div>
          <p className="mt-3 text-xs text-slate-500">Showing {visibleClasses.length} {visibleClasses.length === 1 ? 'class' : 'classes'}.</p>
        </section>

        {classes.length === 0 ? (
          <section className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><h2 className="text-lg font-bold text-slate-900">No class records yet</h2><p className="mt-2 text-sm leading-6 text-slate-600">{isAdmin ? 'Restore the sample records or add a class.' : 'The school has not added the class directory in this browser yet.'}</p></section>
        ) : (
          <>
            {level !== 'secondary' && <section className="mt-10"><div className="mb-4"><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Primary school</p><h2 className="mt-1 text-xl font-bold text-slate-950">Class teachers</h2></div>{primaryClasses.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{primaryClasses.map((item) => <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-3"><h3 className="text-lg font-bold text-slate-950">{item.className}</h3><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">{item.studentCount} students</span></div><p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">Class teacher</p><p className="mt-1 text-base font-semibold text-blue-900">{item.classTeacher || 'Not assigned'}</p>{isAdmin && <RecordActions onEdit={() => startEditRecord(item)} onDelete={() => deleteRecord(item)} />}</article>)}</div> : <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">No primary classes match your search.</p>}</section>}
            {level !== 'primary' && <section className="mt-10"><div className="mb-4"><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Secondary school</p><h2 className="mt-1 text-xl font-bold text-slate-950">Subject teachers</h2></div>{secondaryClasses.length ? <div className="grid gap-4 xl:grid-cols-2">{secondaryClasses.map((item) => <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4"><h3 className="text-lg font-bold text-slate-950">{item.className}</h3><span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">{item.studentCount} students</span></div><div className="divide-y divide-slate-100 px-5">{(item.subjects || []).map((subject, index) => <div key={`${item.id}-${index}`} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span className="font-medium text-slate-700">{subject.name}</span><span className="font-semibold text-blue-900">{subject.teacher}</span></div>)}{(!item.subjects || item.subjects.length === 0) && <p className="py-4 text-sm text-slate-500">No subject teachers have been added.</p>}</div>{isAdmin && <div className="px-5 pb-4"><RecordActions onEdit={() => startEditRecord(item)} onDelete={() => deleteRecord(item)} /></div>}</article>)}</div> : <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">No secondary classes match your search.</p>}</section>}
          </>
        )}
      </div>
    </main>
  )
}

function RecordActions({ onEdit, onDelete }) {
  return <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={onEdit} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-blue-900 hover:bg-blue-50">Edit</button><button type="button" onClick={onDelete} className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50">Delete</button></div>
}
