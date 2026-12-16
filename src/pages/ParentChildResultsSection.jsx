import React, { useEffect, useMemo, useState } from "react";

const DEFAULT_PARENT_RESULTS = [
  {
    parentId: "PAR-001",
    guardianName: "Engr. Emeka Okafor",
    phone: "0805 987 6543",
    email: "emeka.okafor@shell.com",
    children: [
      {
        id: "STU-012",
        fullName: "Kelechi Praise Okafor",
        className: "SS 1",
        feeCleared: true,
        terms: {
          "2026/2027 • 1st Term": {
            position: "3rd of 34",
            attendance: "56 / 60 days",
            formTeacherRemark:
              "Strong analytical performance in sciences and mathematics. Keep up the steady focus.",
            principalRemark:
              "Commendable start to SS 1. Encouraged to participate more in school debates.",
            subjects: [
              { name: "Mathematics", ca: 34, exam: 52, remark: "Excellent" },
              { name: "English Language", ca: 31, exam: 47, remark: "Very Good" },
              { name: "Physics", ca: 33, exam: 49, remark: "Very Good" },
              { name: "Chemistry", ca: 30, exam: 46, remark: "Good" },
              { name: "Biology", ca: 32, exam: 48, remark: "Very Good" },
            ],
          },
          "2026/2027 • 2nd Term": {
            position: "2nd of 34",
            attendance: "58 / 60 days",
            formTeacherRemark:
              "Improved even further across core subjects with neat lab notes.",
            principalRemark:
              "Consistent academic excellence. Keep setting the pace.",
            subjects: [
              { name: "Mathematics", ca: 36, exam: 54, remark: "Distinction" },
              { name: "English Language", ca: 32, exam: 49, remark: "Very Good" },
              { name: "Physics", ca: 34, exam: 51, remark: "Excellent" },
              { name: "Chemistry", ca: 31, exam: 47, remark: "Very Good" },
              { name: "Biology", ca: 33, exam: 50, remark: "Excellent" },
            ],
          },
        },
      },
      {
        id: "STU-028",
        fullName: "Chidinma Okafor",
        className: "Primary 4",
        feeCleared: true,
        terms: {
          "2026/2027 • 1st Term": {
            position: "2nd of 28",
            attendance: "58 / 60 days",
            formTeacherRemark:
              "Cheerful, attentive in class, and consistent with homework submissions.",
            principalRemark:
              "A delight to have in Primary 4. Continue reading widely at home.",
            subjects: [
              { name: "Mathematics", ca: 36, exam: 54, remark: "Distinction" },
              { name: "English Studies", ca: 35, exam: 51, remark: "Excellent" },
              { name: "Basic Science", ca: 34, exam: 49, remark: "Very Good" },
              { name: "Social Studies", ca: 33, exam: 47, remark: "Very Good" },
            ],
          },
        },
      },
    ],
  },
  {
    parentId: "PAR-002",
    guardianName: "Alhaji Ibrahim Mohammed",
    phone: "0818 234 5678",
    email: "i.mohammed@investcorp.ng",
    children: [
      {
        id: "STU-019",
        fullName: "Zainab Amina Mohammed",
        className: "Primary 4",
        feeCleared: false,
        terms: {
          "2026/2027 • 1st Term": {
            position: "5th of 28",
            attendance: "54 / 60 days",
            formTeacherRemark:
              "Good grasp of core topics; extra practice in mental math will boost scores further.",
            principalRemark:
              "Steady progress this term. Please settle outstanding balance for full official transcript.",
            subjects: [
              { name: "Mathematics", ca: 29, exam: 44, remark: "Good" },
              { name: "English Studies", ca: 34, exam: 50, remark: "Very Good" },
              { name: "Basic Science", ca: 31, exam: 45, remark: "Good" },
              { name: "Civic Education", ca: 35, exam: 52, remark: "Excellent" },
            ],
          },
        },
      },
    ],
  },
  {
    parentId: "PAR-003",
    guardianName: "Mr. Okon",
    phone: "0803 000 0000",
    email: "okon.family@gmail.com",
    children: [
      {
        id: "STU-008",
        fullName: "Ifeoma Okon",
        className: "Primary 4",
        feeCleared: true,
        terms: {
          "2026/2027 • 1st Term": {
            position: "6th of 28",
            attendance: "55 / 60 days",
            formTeacherRemark:
              "Polite, cooperative with classmates, and showing steady improvement.",
            principalRemark:
              "Good term performance. Encourage daily reading practice.",
            subjects: [
              { name: "Mathematics", ca: 30, exam: 45, remark: "Good" },
              { name: "English Studies", ca: 32, exam: 48, remark: "Very Good" },
              { name: "Basic Science", ca: 30, exam: 46, remark: "Good" },
              { name: "Social Studies", ca: 31, exam: 47, remark: "Very Good" },
            ],
          },
        },
      },
    ],
  },
  {
    parentId: "PAR-004",
    guardianName: "Dr. Babatunde Adeleke",
    phone: "0803 456 7890",
    email: "babatunde.adeleke@gmail.com",
    children: [
      {
        id: "STU-014",
        fullName: "Somtochukwu Daniel Adeleke",
        className: "JSS 1",
        feeCleared: true,
        terms: {
          "2026/2027 • 1st Term": {
            position: "1st of 32",
            attendance: "59 / 60 days",
            formTeacherRemark:
              "Top of the class with strong discipline and leadership qualities.",
            principalRemark:
              "Outstanding academic start in JSS 1. Keep leading by example.",
            subjects: [
              { name: "Mathematics", ca: 37, exam: 55, remark: "Distinction" },
              { name: "English Language", ca: 34, exam: 50, remark: "Very Good" },
              { name: "Basic Science & Tech", ca: 35, exam: 52, remark: "Excellent" },
              { name: "Business Studies", ca: 33, exam: 48, remark: "Very Good" },
            ],
          },
        },
      },
    ],
  },
];

function getGrade(total) {
  if (total >= 75) return "A";
  if (total >= 65) return "B";
  if (total >= 50) return "C";
  if (total >= 45) return "D";
  return "F";
}

export default function ParentChildResultsSection({
  parent = null,
  records = DEFAULT_PARENT_RESULTS,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedParentId, setSelectedParentId] = useState(
    parent?.id || records[0]?.parentId || "PAR-001",
  );

  const isLockedToParent = Boolean(parent);

  const visibleParents = useMemo(() => {
    if (isLockedToParent) {
      const matched = records.find(
        (item) =>
          item.parentId === parent.id ||
          item.guardianName.toLowerCase() === (parent.name || "").toLowerCase() ||
          item.email.toLowerCase() === (parent.email || "").toLowerCase(),
      );
      if (matched) return [matched];

      return [
        {
          parentId: parent.id || "PAR-CUSTOM",
          guardianName: parent.name,
          phone: parent.phone || "",
          email: parent.email || "",
          children: (parent.wards || []).map((w, i) => ({
            id: w.id || `WARD-${i + 1}`,
            fullName: w.name,
            className: w.className || "Primary 4",
            feeCleared: Number(w.balance || 0) === 0,
            terms: {
              "2026/2027 • 1st Term": {
                position: "In Class",
                attendance: "56 / 60 days",
                formTeacherRemark: "Steady term progress across core subjects.",
                principalRemark: "Keep up the good effort.",
                subjects: [
                  { name: "Mathematics", ca: 32, exam: 48, remark: "Very Good" },
                  { name: "English Studies", ca: 31, exam: 47, remark: "Very Good" },
                  { name: "Basic Science", ca: 30, exam: 46, remark: "Good" },
                ],
              },
            },
          })),
        },
      ];
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return records;

    return records.filter((item) => {
      const parentMatch =
        item.guardianName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q);
      const childMatch = item.children.some(
        (child) =>
          child.fullName.toLowerCase().includes(q) ||
          child.className.toLowerCase().includes(q) ||
          child.id.toLowerCase().includes(q),
      );
      return parentMatch || childMatch;
    });
  }, [isLockedToParent, parent, records, searchQuery]);

  useEffect(() => {
    if (visibleParents.length > 0) {
      const stillExists = visibleParents.some(
        (p) => p.parentId === selectedParentId,
      );
      if (!stillExists) {
        setSelectedParentId(visibleParents[0].parentId);
      }
    }
  }, [visibleParents, selectedParentId]);

  const activeParent =
    visibleParents.find((p) => p.parentId === selectedParentId) ||
    visibleParents[0];

  const [selectedChildId, setSelectedChildId] = useState(
    activeParent?.children?.[0]?.id || "",
  );

  useEffect(() => {
    if (activeParent?.children?.length) {
      const exists = activeParent.children.some(
        (c) => c.id === selectedChildId,
      );
      if (!exists) {
        setSelectedChildId(activeParent.children[0].id);
      }
    }
  }, [activeParent, selectedChildId]);

  const activeChild =
    activeParent?.children?.find((c) => c.id === selectedChildId) ||
    activeParent?.children?.[0];

  const availableTerms = useMemo(
    () => Object.keys(activeChild?.terms || {}),
    [activeChild],
  );

  const [selectedTerm, setSelectedTerm] = useState(
    availableTerms[0] || "2026/2027 • 1st Term",
  );

  useEffect(() => {
    if (availableTerms.length && !availableTerms.includes(selectedTerm)) {
      setSelectedTerm(availableTerms[0]);
    }
  }, [availableTerms, selectedTerm]);

  const currentSheet = activeChild?.terms?.[selectedTerm];

  const computedSubjects = useMemo(() => {
    if (!currentSheet?.subjects) return [];
    return currentSheet.subjects.map((sub) => {
      const total = Number(sub.ca || 0) + Number(sub.exam || 0);
      return {
        ...sub,
        total,
        grade: getGrade(total),
      };
    });
  }, [currentSheet]);

  const termAverage = useMemo(() => {
    if (!computedSubjects.length) return "0.0";
    const totalSum = computedSubjects.reduce((sum, row) => sum + row.total, 0);
    return (totalSum / computedSubjects.length).toFixed(1);
  }, [computedSubjects]);

  if (!activeParent || !activeChild || !currentSheet) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">
          No student results found for the current selection.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">
              Children&apos;s Results
            </h2>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
              Parent Result Viewer
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Select a child and academic term to view continuous assessment,
            exam scores, grades, and teacher remarks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
        >
          Print / Save Result
        </button>
      </div>

      {/* Parent Filter / Selector (shown when not locked to one signed-in parent) */}
      {!isLockedToParent && (
        <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-slate-200/80 bg-slate-50 p-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="parent-result-search"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Find Parent or Child
            </label>
            <input
              id="parent-result-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Okafor, Mohammed, Okon, Adeleke, child name, or class..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-blue-800 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="parent-result-select"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Parent / Guardian Account
            </label>
            <select
              id="parent-result-select"
              value={activeParent.parentId}
              onChange={(e) => setSelectedParentId(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 focus:border-blue-800 focus:outline-none"
            >
              {visibleParents.map((p) => (
                <option key={p.parentId} value={p.parentId}>
                  {p.guardianName} ({p.children.length}{" "}
                  {p.children.length === 1 ? "child" : "children"})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Children Switcher Tabs */}
      <div className="mt-5">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {activeParent.guardianName}&apos;s Children
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {activeParent.children.map((child) => {
            const isSelected = child.id === activeChild.id;
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => setSelectedChildId(child.id)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-blue-900 bg-blue-50/50 ring-2 ring-blue-100"
                    : "border-slate-200 bg-white hover:border-blue-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {child.fullName}
                  </span>
                  <span className="rounded-md bg-blue-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {child.className}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  ID: {child.id}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Term Selector & Summary Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
        <div>
          <span className="text-sm font-bold text-slate-900">
            {activeChild.fullName}
          </span>{" "}
          <span className="text-xs text-slate-500">
            ({activeChild.className} • {activeChild.id})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="result-term-select"
            className="text-xs font-semibold text-slate-600"
          >
            Term:
          </label>
          <select
            id="result-term-select"
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-800 focus:outline-none"
          >
            {availableTerms.map((term) => (
              <option key={term} value={term}>
                {term}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!activeChild.feeCleared && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <strong>Fee Status Notice:</strong> A fee balance is pending for{" "}
          {activeChild.fullName}. Scores are displayed for preview; settle the
          balance to download an official stamped copy.
        </div>
      )}

      {/* Key Metrics */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs text-slate-500">Term Average</div>
          <div className="mt-1 text-xl font-extrabold text-blue-950">
            {termAverage}%
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs text-slate-500">Overall Grade</div>
          <div className="mt-1 text-xl font-extrabold text-blue-950">
            {getGrade(Number(termAverage))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs text-slate-500">Class Position</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {currentSheet.position}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs text-slate-500">Attendance</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {currentSheet.attendance}
          </div>
        </div>
      </div>

      {/* Subjects Breakdown Table */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3 text-right">CA (40)</th>
              <th className="px-4 py-3 text-right">Exam (60)</th>
              <th className="px-4 py-3 text-right">Total (100)</th>
              <th className="px-4 py-3 text-center">Grade</th>
              <th className="px-4 py-3">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {computedSubjects.map((row) => (
              <tr key={row.name} className="hover:bg-slate-50/60">
                <td className="px-4 py-3 font-semibold text-slate-900">
                  {row.name}
                </td>
                <td className="px-4 py-3 text-right text-slate-700">{row.ca}</td>
                <td className="px-4 py-3 text-right text-slate-700">
                  {row.exam}
                </td>
                <td className="px-4 py-3 text-right font-bold text-slate-900">
                  {row.total}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-900">
                    {row.grade}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{row.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Remarks */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Form Teacher&apos;s Remark
          </div>
          <p className="mt-1.5 text-sm text-slate-700">
            {currentSheet.formTeacherRemark}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Principal&apos;s Remark
          </div>
          <p className="mt-1.5 text-sm text-slate-700">
            {currentSheet.principalRemark}
          </p>
        </div>
      </div>
    </section>
  );
}