import React, { useMemo, useState } from "react";

const SESSION_DATA = {
  "2025/2026 Session": {
    terms: [
      { term: "First Term", expected: 4100000, collected: 3850000 },
      { term: "Second Term", expected: 4200000, collected: 3540000 },
      { term: "Third Term", expected: 3900000, collected: 2910000 },
    ],
    channels: [
      { name: "Bank Transfer", amount: 6800000, share: 66, color: "bg-emerald-600" },
      { name: "Online Gateway (Paystack)", amount: 2400000, share: 23, color: "bg-blue-700" },
      { name: "POS / Cash", amount: 1100000, share: 11, color: "bg-amber-500" },
    ],
    waivers: { amount: 180000, label: "₦180k", note: "4 approved sibling/staff waivers" },
    overdue30Plus: { amount: 1200000, label: "₦1.2m", students: 14 },
  },
  "2024/2025 Session": {
    terms: [
      { term: "First Term", expected: 3750000, collected: 3375000 },
      { term: "Second Term", expected: 3800000, collected: 3040000 },
      { term: "Third Term", expected: 3650000, collected: 2847000 },
    ],
    channels: [
      { name: "Bank Transfer", amount: 5920000, share: 64, color: "bg-emerald-600" },
      { name: "Online Gateway (Paystack)", amount: 2130000, share: 23, color: "bg-blue-700" },
      { name: "POS / Cash", amount: 1212000, share: 13, color: "bg-amber-500" },
    ],
    waivers: { amount: 145000, label: "₦145k", note: "3 approved sibling/staff waivers" },
    overdue30Plus: { amount: 980000, label: "₦980k", students: 11 },
  },
};

const CLASS_COLLECTION = [
  { className: "Primary 1", rate: 94, collected: 2162000, expected: 2300000 },
  { className: "Primary 2", rate: 88, collected: 1936000, expected: 2200000 },
  { className: "Primary 3", rate: 85, collected: 1785000, expected: 2100000 },
  { className: "Primary 4", rate: 82, collected: 1640000, expected: 2000000 },
  { className: "Primary 5", rate: 71, collected: 1349000, expected: 1900000 },
];

const AGING_BUCKETS = [
  {
    label: "0–15 Days (Grace Period)",
    amount: 450000,
    students: 9,
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
  {
    label: "16–30 Days Overdue",
    amount: 250000,
    students: 5,
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    label: "30+ Days Overdue",
    amount: 1200000,
    students: 14,
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
];

const INITIAL_DEBTORS = [
  {
    id: "RC-102",
    name: "David Bello",
    className: "Primary 2",
    billed: 180000,
    paid: 90000,
    daysOverdue: 18,
    guardianPhone: "+234 803 412 8890",
  },
  {
    id: "RC-118",
    name: "Daniel Eze",
    className: "Primary 5",
    billed: 195000,
    paid: 75000,
    daysOverdue: 36,
    guardianPhone: "+234 809 774 1204",
  },
  {
    id: "RC-084",
    name: "Amina Yusuf",
    className: "Primary 1",
    billed: 175000,
    paid: 125000,
    daysOverdue: 9,
    guardianPhone: "+234 812 550 3319",
  },
  {
    id: "RC-141",
    name: "Toluwanimi Adeyemi",
    className: "Primary 4",
    billed: 185000,
    paid: 65000,
    daysOverdue: 42,
    guardianPhone: "+234 706 901 4428",
  },
];

const formatNaira = (amount) =>
  `₦${Number(amount || 0).toLocaleString("en-NG")}`;

const formatCompact = (amount) => {
  if (amount >= 1_000_000) return `₦${(amount / 1_000_000).toFixed(1)}m`;
  if (amount >= 1_000) return `₦${Math.round(amount / 1_000)}k`;
  return formatNaira(amount);
};

function getAgingBadge(days) {
  if (days <= 15) {
    return {
      text: `${days} days (Grace)`,
      classes: "bg-slate-100 text-slate-700",
    };
  }
  if (days <= 30) {
    return {
      text: `${days} days overdue`,
      classes: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20",
    };
  }
  return {
    text: `${days} days overdue`,
    classes: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20",
  };
}

export default function ReportPage({ onBack }) {
  const [session, setSession] = useState("2025/2026 Session");
  const [termFilter, setTermFilter] = useState("Second Term");
  const [selectedClass, setSelectedClass] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [statusBanner, setStatusBanner] = useState("");

  const activeSessionData = SESSION_DATA[session] || SESSION_DATA["2025/2026 Session"];

  const termSummary = useMemo(() => {
    const terms = activeSessionData.terms;
    if (termFilter === "All Terms") {
      const totalExpected = terms.reduce((s, t) => s + t.expected, 0);
      const totalCollected = terms.reduce((s, t) => s + t.collected, 0);
      const rate = totalExpected > 0 ? ((totalCollected / totalExpected) * 100).toFixed(1) : "0.0";
      return {
        rate,
        collectedLabel: formatCompact(totalCollected),
        expectedLabel: formatCompact(totalExpected),
      };
    }

    const matched = terms.find((t) => t.term === termFilter) || terms[1];
    const rate = matched.expected > 0 ? ((matched.collected / matched.expected) * 100).toFixed(1) : "0.0";
    return {
      rate,
      collectedLabel: formatCompact(matched.collected),
      expectedLabel: formatCompact(matched.expected),
    };
  }, [activeSessionData, termFilter]);

  const filteredDebtors = useMemo(() => {
    return INITIAL_DEBTORS.filter((student) => {
      const matchesClass =
        selectedClass === "All" || student.className === selectedClass;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        student.name.toLowerCase().includes(q) ||
        student.id.toLowerCase().includes(q) ||
        student.className.toLowerCase().includes(q);
      return matchesClass && matchesSearch;
    });
  }, [selectedClass, searchQuery]);

  const handleExport = (format) => {
    setExportMenuOpen(false);
    if (format === "PDF Summary") {
      window.print();
      setStatusBanner(
        `Opened print/PDF summary for Royal Crest International School (${session} • ${termFilter}).`
      );
      return;
    }

    const headers = ["ID", "Student", "Class", "Billed", "Paid", "Balance Due", "Days Overdue"];
    const rows = filteredDebtors.map((d) => [
      d.id,
      `"${d.name}"`,
      `"${d.className}"`,
      d.billed,
      d.paid,
      d.billed - d.paid,
      d.daysOverdue,
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `royal-crest-report-${session.replace(/\W+/g, "-")}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setStatusBanner(
      `Exported CSV report for Royal Crest International School (${session} • ${termFilter}).`
    );
  };

  const handleSendReminder = (student) => {
    setStatusBanner(
      `Payment reminder queued for ${student.name} (${formatNaira(
        student.billed - student.paid
      )} balance due via ${student.guardianPhone}).`
    );
  };

  const handleBulkReminder = () => {
    setStatusBanner(
      `Bulk reminder queued for ${filteredDebtors.length} filtered student balance record(s).`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Header & Global Control Bar */}
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  ← Overview
                </button>
              )}
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
              <span className="text-xs font-semibold tracking-wide text-emerald-700 uppercase">
                Royal Crest International School
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Reports &amp; Financial Analytics
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Reconcile collections, track overdue balances, and export statements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Academic Session"
              value={session}
              onChange={(e) => setSession(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 focus:border-blue-700 focus:bg-white focus:outline-none"
            >
              <option value="2025/2026 Session">2025/2026 Session</option>
              <option value="2024/2025 Session">2024/2025 Session</option>
            </select>

            <select
              aria-label="Term Filter"
              value={termFilter}
              onChange={(e) => setTermFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 focus:border-blue-700 focus:bg-white focus:outline-none"
            >
              <option value="All Terms">All Terms</option>
              <option value="First Term">First Term</option>
              <option value="Second Term">Second Term</option>
              <option value="Third Term">Third Term</option>
            </select>

            <div className="relative">
              <button
                type="button"
                onClick={() => setExportMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:outline-none"
              >
                <span>Export Report</span>
                <span aria-hidden="true">▾</span>
              </button>

              {exportMenuOpen && (
                <div className="ring-opacity-5 absolute right-0 z-20 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg ring-1 ring-black">
                  <button
                    type="button"
                    onClick={() => handleExport("PDF Summary")}
                    className="block w-full px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                  >
                    Download PDF Summary
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExport("CSV Spreadsheet")}
                    className="block w-full px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                  >
                    Export CSV (Excel)
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Action Feedback Banner */}
        {statusBanner && (
          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => setStatusBanner("")}
              className="ml-4 text-xs font-semibold text-emerald-700 hover:text-emerald-950"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Top KPI Summary Row */}
        <section
          aria-label="Key Financial Metrics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Collection Rate
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {termSummary.rate}%
            </p>
            <p className="mt-1.5 text-xs font-medium text-emerald-600">
              +4.2% vs previous term
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Total Collected
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {termSummary.collectedLabel}
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              of {termSummary.expectedLabel} expected ({termFilter})
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Overdue 30+ Days
            </p>
            <p className="mt-2 text-3xl font-bold text-red-600">
              {activeSessionData.overdue30Plus.label}
            </p>
            <p className="mt-1.5 text-xs font-medium text-amber-700">
              {activeSessionData.overdue30Plus.students} students in critical aging
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Discounts &amp; Waivers
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {activeSessionData.waivers.label}
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              {activeSessionData.waivers.note}
            </p>
          </div>
        </section>

        {/* Visual Analytics Row: Expected vs Collected + Payment Channels */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Expected vs. Collected by Term
                </h2>
                <p className="text-xs text-slate-500">
                  Comparison across {session} terms
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-300" />
                  Expected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
                  Collected
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {activeSessionData.terms.map((item) => {
                const collectedPct = Math.round(
                  (item.collected / item.expected) * 100
                );
                return (
                  <div key={item.term} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        {item.term}
                      </span>
                      <span className="text-xs text-slate-600">
                        <strong className="text-emerald-700">
                          {formatNaira(item.collected)}
                        </strong>{" "}
                        / {formatNaira(item.expected)} ({collectedPct}%)
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${collectedPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-5">
            <h2 className="text-base font-semibold text-slate-900">
              Payment Channels
            </h2>
            <p className="text-xs text-slate-500">
              Reconciliation split across collection methods
            </p>

            <div className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
              {activeSessionData.channels.map((channel) => (
                <div
                  key={channel.name}
                  className={channel.color}
                  style={{ width: `${channel.share}%` }}
                  title={`${channel.name}: ${channel.share}%`}
                />
              ))}
            </div>

            <ul className="mt-5 divide-y divide-slate-100">
              {activeSessionData.channels.map((channel) => (
                <li
                  key={channel.name}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${channel.color}`}
                    />
                    <span className="font-medium text-slate-700">
                      {channel.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-slate-900">
                      {formatNaira(channel.amount)}
                    </span>
                    <span className="ml-2 text-xs text-slate-500">
                      ({channel.share}%)
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Mid-Level Breakdown: Class Collection Rate + Receivables Aging */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Collection Rate by Class
                </h2>
                <p className="text-xs text-slate-500">
                  Click a class row to filter the receivables table below
                </p>
              </div>
              {selectedClass !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedClass("All")}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  Clear ({selectedClass})
                </button>
              )}
            </div>

            <div className="mt-4 space-y-2.5">
              {CLASS_COLLECTION.map((row) => {
                const isSelected = selectedClass === row.className;
                return (
                  <button
                    key={row.className}
                    type="button"
                    onClick={() =>
                      setSelectedClass(isSelected ? "All" : row.className)
                    }
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? "border-blue-700 bg-blue-50/60"
                        : "border-slate-100 hover:border-slate-200 hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        {row.className}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {row.rate}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-600"
                        style={{ width: `${row.rate}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h2 className="text-base font-semibold text-slate-900">
              Receivables Aging Buckets
            </h2>
            <p className="text-xs text-slate-500">
              Breakdown of ₦1.9m total outstanding balances by overdue age
            </p>

            <div className="mt-4 space-y-3">
              {AGING_BUCKETS.map((bucket) => (
                <div
                  key={bucket.label}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-4"
                >
                  <div>
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${bucket.badgeClass}`}
                    >
                      {bucket.label}
                    </span>
                    <p className="mt-1.5 text-xs text-slate-500">
                      {bucket.students} student accounts
                    </p>
                  </div>
                  <p className="text-lg font-bold text-slate-900">
                    {formatNaira(bucket.amount)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Actionable Debtors & Receivables Table */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Outstanding Balances &amp; Follow-Up
              </h2>
              <p className="text-xs text-slate-500">
                Showing {filteredDebtors.length} student record(s)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student or ID..."
                aria-label="Search student or ID"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none sm:w-56"
              />

              <select
                aria-label="Filter by class"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 focus:border-blue-700 focus:bg-white focus:outline-none"
              >
                <option value="All">All Classes</option>
                {CLASS_COLLECTION.map((c) => (
                  <option key={c.className} value={c.className}>
                    {c.className}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleBulkReminder}
                className="rounded-xl border border-emerald-600 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                Send Bulk Reminder
              </button>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  <th className="py-3 pr-4">Student</th>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Billed</th>
                  <th className="px-4 py-3">Paid</th>
                  <th className="px-4 py-3">Balance Due</th>
                  <th className="px-4 py-3">Aging</th>
                  <th className="py-3 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDebtors.map((student) => {
                  const balance = student.billed - student.paid;
                  const badge = getAgingBadge(student.daysOverdue);
                  return (
                    <tr
                      key={student.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-slate-900">
                          {student.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {student.id}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {student.className}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {formatNaira(student.billed)}
                      </td>
                      <td className="px-4 py-3.5 text-emerald-700">
                        {formatNaira(student.paid)}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        {formatNaira(balance)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.classes}`}
                        >
                          {badge.text}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleSendReminder(student)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                          >
                            Remind
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedStudent(student)}
                            className="rounded-lg bg-blue-700 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                          >
                            Ledger
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredDebtors.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-8 text-center text-sm text-slate-500"
                    >
                      No matching student records found for this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Ledger Preview Drawer/Modal */}
        {selectedStudent && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedStudent.name} Fee Ledger`}
            className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/40 p-4"
          >
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    ID: {selectedStudent.id} • {selectedStudent.className}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                >
                  ✕
                </button>
              </div>

              <dl className="mt-5 space-y-2.5 rounded-xl bg-slate-50 p-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Guardian Contact</dt>
                  <dd className="font-medium text-slate-800">
                    {selectedStudent.guardianPhone}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Total Billed</dt>
                  <dd className="font-semibold text-slate-900">
                    {formatNaira(selectedStudent.billed)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Amount Paid</dt>
                  <dd className="font-semibold text-emerald-700">
                    {formatNaira(selectedStudent.paid)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2.5">
                  <dt className="font-semibold text-slate-700">Balance Due</dt>
                  <dd className="font-bold text-red-600">
                    {formatNaira(selectedStudent.billed - selectedStudent.paid)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleSendReminder(selectedStudent);
                    setSelectedStudent(null);
                  }}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Send Payment Reminder
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}