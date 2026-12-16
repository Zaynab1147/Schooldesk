import React, { useMemo, useState } from "react";

const INITIAL_APPLICANTS = [
  {
    refId: "APP-2026-026",
    feePaid: true,
    date: "16 Dec 2026",
    name: "Hassan Hassan",
    gender: "Male",
    dob: "2012-12-11",
    className: "Primary 4",
    previousSchool: "st. mary acdemy",
    parent: "man",
    phone: "09048424945",
    email: "hassan50hassan2025@gmail.com",
    status: "New",
    assessment: "Pending Exam",
  },
  {
    refId: "APP-2026-025",
    feePaid: true,
    date: "15 Dec 2026",
    name: "fhhhk,mm",
    gender: "Female",
    dob: "2008-02-23",
    className: "Primary 4",
    previousSchool: "hg/.lkjhgfghj",
    parent: "fhjkjkbbzsd",
    phone: "874567890",
    email: "larrywealth617@gmail.com",
    status: "New",
    assessment: "Pending Exam",
  },
  {
    refId: "APP-2026-024",
    feePaid: true,
    date: "14 Dec 2026",
    name: "Wealth Larry",
    gender: "Female",
    dob: "DOB not provided",
    className: "Primary 4",
    previousSchool: "",
    parent: "mr.Adeyemi",
    phone: "08104361429",
    email: "larrywealth617@gmail.com",
    status: "New",
    assessment: "Pending Exam",
  },
  {
    refId: "APP-2026-003",
    feePaid: true,
    date: "25 Oct 2026",
    name: "Kelechi Praise Okafor",
    gender: "Male",
    dob: "2011-11-08",
    className: "SS 1",
    previousSchool: "Kings College, Lagos",
    parent: "Engr. Emeka Okafor",
    phone: "08059876543",
    email: "emeka.okafor@shell.com",
    status: "Admitted",
    assessment: "95%",
  },
  {
    refId: "APP-2026-002",
    feePaid: true,
    date: "24 Oct 2026",
    name: "Zainab Amina Mohammed",
    gender: "Female",
    dob: "2016-03-21",
    className: "Primary 4",
    previousSchool: "Corona School, Victoria Island, Lagos",
    parent: "Alhaji Ibrahim Mohammed",
    phone: "08182345678",
    email: "i.mohammed@investcorp.ng",
    status: "Assessment Scheduled",
    assessment: "92%",
  },
  {
    refId: "APP-2026-001",
    feePaid: true,
    date: "22 Oct 2026",
    name: "Somtochukwu Daniel Adeleke",
    gender: "Male",
    dob: "2014-06-15",
    className: "JSS 1",
    previousSchool: "Grace Children School, Gbagada, Lagos",
    parent: "Dr. & Mrs. Babatunde Adeleke",
    phone: "08034567890",
    email: "babatunde.adeleke@gmail.com",
    status: "Under Review",
    assessment: "Pending Exam",
  },
];

const CLASS_OPTIONS = ["Primary 4", "Primary 5", "JSS 1", "JSS 2", "SS 1", "SS 2"];
const STATUS_OPTIONS = [
  "New",
  "Under Review",
  "Assessment Scheduled",
  "Offer Extended",
  "Admitted",
];

function getStatusBadgeClass(status) {
  switch (status) {
    case "Admitted":
      return "bg-blue-700 text-white";
    case "Assessment Scheduled":
      return "bg-blue-50 text-blue-700 border border-blue-200";
    case "Under Review":
      return "bg-amber-50 text-amber-700 border border-amber-200";
    default:
      return "bg-blue-100 text-blue-700";
  }
}

export default function StudentsPage() {
  const [applicants, setApplicants] = useState(INITIAL_APPLICANTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredApplicants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return applicants.filter((item) => {
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.parent.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.refId.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q);

      const matchesClass = !selectedClass || item.className === selectedClass;
      const matchesStatus = !selectedStatus || item.status === selectedStatus;

      return matchesQuery && matchesClass && matchesStatus;
    });
  }, [applicants, searchQuery, selectedClass, selectedStatus]);

  const handleAdmit = (refId) => {
    setApplicants((prev) =>
      prev.map((student) =>
        student.refId === refId ? { ...student, status: "Admitted" } : student
      )
    );
  };

  const handleExportCsv = () => {
    const headers = [
      "Ref ID",
      "Date",
      "Child Full Name",
      "Gender",
      "DOB",
      "Class",
      "Parent",
      "Phone",
      "Email",
      "Status",
      "Assessment",
    ];
    const rows = filteredApplicants.map((s) =>
      [
        s.refId,
        s.date,
        s.name,
        s.gender,
        s.dob,
        s.className,
        s.parent,
        s.phone,
        s.email,
        s.status,
        s.assessment,
      ]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rehoboth-applied-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a href="#top" className="text-lg font-bold text-blue-700 tracking-tight">
            RoyalCresh International School
          </a>
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600">
            <a href="#fees" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">
              Fees ledger
            </a>
            <a href="#results" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">
              Results
            </a>
            <a href="#broadcast" className="px-3 py-1.5 rounded-lg hover:bg-slate-100">
              Broadcast
            </a>
            <a
              href="#applied-students"
              className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-semibold"
            >
              Applied Students
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="italic text-slate-500">School Administrator</span>
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium"
          >
            Log out
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1">
              <h1 className="text-2xl font-bold text-slate-900">
                Admissions Management · Applied Students
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                🔒 School Admin Only
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Confidential registry of prospective student applications. Review submissions,
              inspect full records, enter assessment marks, and admit pupils.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-700 text-blue-700 bg-white hover:bg-blue-50 text-sm font-medium transition self-start"
          >
            <span>📥</span> Export All to CSV
          </button>
        </div>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500 mb-2">Total Applicants</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-blue-700">26</span>
              <span className="text-xs text-slate-500">Received to date</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500 mb-2">Awaiting Assessment</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-amber-600">12</span>
              <span className="text-xs text-slate-500">New or under review</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500 mb-2">Assessments Scheduled</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-blue-700">1</span>
              <span className="text-xs text-slate-500">Exam dates assigned</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500 mb-2">Admitted &amp; Enrolled</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-blue-700">13</span>
              <span className="text-xs text-slate-500">Issued Student IDs</span>
            </div>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              🔍
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search applicant name, parent, phone, ref ID..."
              aria-label="Search student info"
              className="w-full pl-10 pr-9 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute inset-y-0 right-2.5 flex items-center text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            aria-label="Filter by class"
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="">All Classes</option>
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            aria-label="Filter by status"
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <span className="text-xs text-slate-500 whitespace-nowrap lg:px-2">
            Showing <strong className="text-slate-700">{filteredApplicants.length}</strong> of{" "}
            <strong className="text-slate-700">{applicants.length}</strong> applicants
          </span>
        </section>

        {/* Applicants Table */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">Ref ID</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Child Full Name</th>
                  <th className="py-3.5 px-4">Class</th>
                  <th className="py-3.5 px-4">Parent / Contact</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Assessment</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredApplicants.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 px-4 text-center text-slate-500">
                      No matching student records found. Try clearing your search or filters.
                    </td>
                  </tr>
                ) : (
                  filteredApplicants.map((student) => (
                    <tr key={student.refId} className="hover:bg-slate-50/80 transition">
                      <td className="py-4 px-4 align-top">
                        <div className="font-semibold text-slate-900">{student.refId}</div>
                        {student.feePaid && (
                          <span className="inline-block mt-1 px-2 py-0.5 text-[11px] font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                            ✓ Fee Paid
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top text-slate-600 whitespace-nowrap">
                        {student.date}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <div className="font-semibold text-slate-900">{student.name}</div>
                        <div className="text-xs text-slate-500">
                          {student.gender} ·{" "}
                          {student.dob.startsWith("DOB") ? student.dob : `DOB: ${student.dob}`}
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <div className="font-medium text-slate-800">{student.className}</div>
                        {student.previousSchool && (
                          <div className="text-xs text-slate-500">
                            Ex: {student.previousSchool}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <div className="font-medium text-slate-800">{student.parent}</div>
                        <div className="text-xs text-slate-500">📞 {student.phone}</div>
                        <div className="text-xs text-slate-500">✉️ {student.email}</div>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <span
                          className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${getStatusBadgeClass(
                            student.status
                          )}`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 align-top text-xs font-medium text-blue-700">
                        {student.assessment}
                      </td>
                      <td className="py-4 px-4 align-top text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => setSelectedStudent(student)}
                          className="text-xs font-medium text-slate-600 hover:text-blue-700"
                        >
                          Inspect Details →
                        </button>
                        {student.status !== "Admitted" && (
                          <button
                            type="button"
                            onClick={() => handleAdmit(student.refId)}
                            className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-medium transition"
                          >
                            Admit
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Inspect Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-lg">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-semibold text-blue-700">
                  {selectedStudent.refId}
                </span>
                <h2 className="text-lg font-bold text-slate-900">{selectedStudent.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-semibold"
              >
                ✕ Close
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm border-t border-slate-100 pt-4">
              <div>
                <dt className="text-xs text-slate-500">Applying For</dt>
                <dd className="font-medium text-slate-800">{selectedStudent.className}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Status</dt>
                <dd className="font-medium text-blue-700">{selectedStudent.status}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Parent / Guardian</dt>
                <dd className="font-medium text-slate-800">{selectedStudent.parent}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Phone</dt>
                <dd className="font-medium text-slate-800">{selectedStudent.phone}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="font-medium text-slate-800">{selectedStudent.email}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}