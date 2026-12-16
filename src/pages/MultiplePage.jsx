import React, { useEffect, useMemo, useState } from "react";

const FAMILY_ACCOUNTS = [
  {
    familyId: "FAM-001",
    familyName: "Okafor Family",
    guardianName: "Engr. Emeka Okafor",
    phone: "0805 987 6543",
    email: "emeka.okafor@shell.com",
    wards: [
      {
        id: "okafor-1",
        studentId: "STU-012",
        fullName: "Kelechi Praise Okafor",
        className: "SS 1",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 165000,
        siblingDiscountPercent: 0,
        selected: true,
        amountToPay: 165000,
      },
      {
        id: "okafor-2",
        studentId: "STU-028",
        fullName: "Chidinma Okafor",
        className: "Primary 4",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 110000,
        siblingDiscountPercent: 10,
        selected: true,
        amountToPay: 99000,
      },
    ],
  },
  {
    familyId: "FAM-002",
    familyName: "Mohammed Family",
    guardianName: "Alhaji Ibrahim Mohammed",
    phone: "0818 234 5678",
    email: "i.mohammed@investcorp.ng",
    wards: [
      {
        id: "mohammed-1",
        studentId: "STU-019",
        fullName: "Zainab Amina Mohammed",
        className: "Primary 4",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 110000,
        siblingDiscountPercent: 0,
        selected: true,
        amountToPay: 110000,
      },
    ],
  },
  {
    familyId: "FAM-003",
    familyName: "Adebayo Family",
    guardianName: "Mrs. Folake Adebayo",
    phone: "+234 809 441 8820",
    email: "folake.adebayo@example.com",
    wards: [
      {
        id: "adebayo-1",
        studentId: "RCIS-2026-088",
        fullName: "Toluwanimi Adebayo",
        className: "SS 1",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 185000,
        siblingDiscountPercent: 0,
        selected: true,
        amountToPay: 185000,
      },
      {
        id: "adebayo-2",
        studentId: "RCIS-2026-127",
        fullName: "Damilola Adebayo",
        className: "JSS 1",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 140000,
        siblingDiscountPercent: 10,
        selected: true,
        amountToPay: 126000,
      },
    ],
  },
  {
    familyId: "FAM-004",
    familyName: "Lawal Family",
    guardianName: "Mr. Ibrahim Lawal",
    phone: "+234 701 882 3410",
    email: "i.lawal@example.com",
    wards: [
      {
        id: "lawal-1",
        studentId: "RCIS-2026-151",
        fullName: "Aisha Lawal",
        className: "Primary 5",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 115000,
        siblingDiscountPercent: 0,
        selected: true,
        amountToPay: 115000,
      },
      {
        id: "lawal-2",
        studentId: "RCIS-2026-163",
        fullName: "Zainab Lawal",
        className: "Nursery 2",
        feeLabel: "2026/2027 • 1st Term Tuition & Levies",
        outstandingBalance: 85000,
        siblingDiscountPercent: 10,
        selected: true,
        amountToPay: 76500,
      },
    ],
  },
];

const PAYMENT_METHODS = [
  "Bank Transfer",
  "POS / Card",
  "Cash",
  "Paystack / Flutterwave",
];

const DEMO_WARD_PAYMENT_PROFILES = [
  { id: "STU-012", fullName: "Kelechi Praise Okafor", className: "SS 1", balance: 165000 },
  { id: "STU-028", fullName: "Chidinma Okafor", className: "Primary 4", balance: 99000 },
  { id: "STU-003", fullName: "Amina Yusuf", className: "Primary 1", balance: 65000 },
  { id: "STU-004", fullName: "Daniel Adeyemi", className: "Primary 2", balance: 75000 },
  { id: "STU-005", fullName: "Zara Ibrahim", className: "Primary 3", balance: 92000 },
  { id: "STU-006", fullName: "Samuel Okafor", className: "Primary 4", balance: 115000 },
  { id: "STU-007", fullName: "Maryam Bello", className: "Primary 5", balance: 80000 },
  { id: "STU-008A", fullName: "David Eze", className: "Primary 6", balance: 104000 },
  { id: "STU-009A", fullName: "Esther Mohammed", className: "JSS 1", balance: 128000 },
  { id: "STU-010A", fullName: "Emmanuel Okonkwo", className: "JSS 2", balance: 135000 },
  { id: "STU-011A", fullName: "Fatima Abdullahi", className: "JSS 3", balance: 142000 },
  { id: "STU-012A", fullName: "Chinedu Nwosu", className: "SS 1", balance: 152000 },
  { id: "STU-013A", fullName: "Grace Adebayo", className: "SS 2", balance: 160000 },
  { id: "STU-014A", fullName: "Ibrahim Suleiman", className: "SS 3", balance: 175000 },
  { id: "STU-015A", fullName: "Blessing Ojo", className: "Primary 4", balance: 89000 },
];
function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function getNetDue(ward) {
  const discountFactor = 1 - (ward.siblingDiscountPercent || 0) / 100;
  return Math.round(ward.outstandingBalance * discountFactor);
}

function cloneFamilyWards(family) {
  return family.wards.map((w) => ({ ...w }));
}

function buildParentAccountFromProp(parentProp) {
  const isDemoResultsFamily =
    parentProp.id === "PAR-001" ||
    parentProp.parentId === "PAR-001" ||
    (parentProp.name || "").trim().toLowerCase() === "engr. emeka okafor";
  const sourceWards = isDemoResultsFamily
    ? DEMO_WARD_PAYMENT_PROFILES
    : parentProp.wards || [];

  const mappedWards = sourceWards.map((ward, index) => {
    const rawBalance = ward.outstandingBalance ?? ward.balance ?? ward.feeBalance ?? ward.amountOwed ?? ward.amountDue;
    const balanceText = typeof rawBalance === "string" ? rawBalance.trim() : rawBalance;
    const parsedBalance = typeof balanceText === "string"
      ? Number(balanceText.replace(/[^\d.-]/g, ""))
      : Number(balanceText);
    const balanceAvailable =
      balanceText !== undefined && balanceText !== null && balanceText !== "" &&
      Number.isFinite(parsedBalance) && parsedBalance >= 0;
    const balance = balanceAvailable ? parsedBalance : null;

    return {
      id: `${parentProp.id || "parent"}-${ward.id || index}`,
      studentId: ward.studentId || ward.id || `STU-${index + 1}`,
      fullName: ward.fullName || ward.name || "Unnamed student",
      className: ward.className || "Class not provided",
      feeLabel: ward.feeLabel || "2026/2027 • 1st Term fees",
      outstandingBalance: balance,
      balanceAvailable,
      siblingDiscountPercent: 0,
      selected: false,
      amountToPay: 0,
    };
  });

  return {
    familyId: parentProp.id || "FAM-PARENT",
    familyName: `${parentProp.name || "Parent"} Family`,
    guardianName: parentProp.name || "Parent account",
    phone: parentProp.phone || "",
    email: parentProp.email || "",
    isDemo: isDemoResultsFamily,
    wards: mappedWards,
  };
}

export default function MultiplePage({
  parent = null,
  onSubmitPayment,
  onPaymentRecorded,
}) {
  const isParentScoped = Boolean(parent);

  const accountsList = useMemo(() => {
    if (!isParentScoped) return FAMILY_ACCOUNTS;
    const scoped = buildParentAccountFromProp(parent);
    return [scoped];
  }, [isParentScoped, parent]);

  const [searchQuery, setSearchQuery] = useState("");
  const [wardSearchQuery, setWardSearchQuery] = useState("");
  const [wardClassFilter, setWardClassFilter] = useState("All Classes");
  const [selectedFamilyId, setSelectedFamilyId] = useState(
    accountsList[0]?.familyId || FAMILY_ACCOUNTS[0].familyId,
  );
  const [wardsByFamily, setWardsByFamily] = useState(() => {
    const map = {};
    for (const fam of accountsList) {
      map[fam.familyId] = cloneFamilyWards(fam);
    }
    return map;
  });
  const [paymentMethod, setPaymentMethod] = useState("Bank Transfer");
  const [reference, setReference] = useState("");
  const [lastReceipt, setLastReceipt] = useState(null);

  useEffect(() => {
    const firstId = accountsList[0]?.familyId || FAMILY_ACCOUNTS[0].familyId;
    setSelectedFamilyId(firstId);
    setWardsByFamily((prev) => {
      const next = { ...prev };
      for (const fam of accountsList) {
        if (!next[fam.familyId]) {
          next[fam.familyId] = cloneFamilyWards(fam);
        }
      }
      return next;
    });
    setLastReceipt(null);
  }, [accountsList]);

  const activeFamily = useMemo(
    () =>
      accountsList.find((f) => f.familyId === selectedFamilyId) ||
      accountsList[0],
    [accountsList, selectedFamilyId],
  );

  const matchingFamilies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return accountsList;

    return accountsList.filter((fam) => {
      const famMatch =
        fam.familyId.toLowerCase().includes(q) ||
        fam.familyName.toLowerCase().includes(q) ||
        fam.guardianName.toLowerCase().includes(q) ||
        fam.phone.toLowerCase().includes(q) ||
        fam.email.toLowerCase().includes(q);

      const wardMatch = fam.wards.some(
        (w) =>
          w.fullName.toLowerCase().includes(q) ||
          w.studentId.toLowerCase().includes(q) ||
          w.className.toLowerCase().includes(q),
      );

      return famMatch || wardMatch;
    });
  }, [accountsList, searchQuery]);

  const handleSelectFamily = (familyId) => {
    setSelectedFamilyId(familyId);
    setLastReceipt(null);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    const q = value.trim().toLowerCase();
    if (!q) return;

    const firstMatch = accountsList.find((fam) => {
      const famMatch =
        fam.familyId.toLowerCase().includes(q) ||
        fam.familyName.toLowerCase().includes(q) ||
        fam.guardianName.toLowerCase().includes(q) ||
        fam.phone.toLowerCase().includes(q);
      const wardMatch = fam.wards.some(
        (w) =>
          w.fullName.toLowerCase().includes(q) ||
          w.studentId.toLowerCase().includes(q) ||
          w.className.toLowerCase().includes(q),
      );
      return famMatch || wardMatch;
    });

    if (firstMatch) {
      setSelectedFamilyId(firstMatch.familyId);
    }
  };

  const wards = wardsByFamily[activeFamily.familyId] || [];
  const wardClassOptions = useMemo(
    () => ["All Classes", ...new Set(wards.map((ward) => ward.className).filter(Boolean))],
    [wards],
  );
  const visibleWards = useMemo(() => {
    const query = wardSearchQuery.trim().toLowerCase();
    return wards.filter((ward) => {
      const matchesNameOrId = !query ||
        ward.fullName.toLowerCase().includes(query) ||
        ward.studentId.toLowerCase().includes(query);
      const matchesClass = wardClassFilter === "All Classes" || ward.className === wardClassFilter;
      return matchesNameOrId && matchesClass;
    });
  }, [wards, wardSearchQuery, wardClassFilter]);
  const payableWards = wards.filter((ward) => ward.balanceAvailable !== false && getNetDue(ward) > 0);
  const allSelected = payableWards.length > 0 && payableWards.every((ward) => ward.selected);

  const updateCurrentWards = (updater) => {
    setWardsByFamily((prev) => ({
      ...prev,
      [activeFamily.familyId]: updater(prev[activeFamily.familyId] || []),
    }));
  };

  const toggleSelectAll = () => {
    const nextState = !allSelected;
    updateCurrentWards((current) =>
      current.map((ward) => ({
        ...ward,
        selected: nextState && ward.balanceAvailable !== false && getNetDue(ward) > 0,
        amountToPay: nextState && ward.balanceAvailable !== false ? getNetDue(ward) : ward.amountToPay,
      })),
    );
  };

  const toggleWard = (id) => {
    updateCurrentWards((current) =>
      current.map((ward) => {
        if (ward.id !== id) return ward;
        const nextSelected = !ward.selected;
        return {
          ...ward,
          selected: nextSelected,
          amountToPay: nextSelected ? getNetDue(ward) : ward.amountToPay,
        };
      }),
    );
  };

  const handleAmountChange = (id, rawValue) => {
    const numeric = Math.max(0, Number(rawValue.replace(/[^\d]/g, "")) || 0);
    updateCurrentWards((current) =>
      current.map((ward) => {
        if (ward.id !== id) return ward;
        const netDue = getNetDue(ward);
        const clamped = Math.min(numeric, netDue);
        return {
          ...ward,
          amountToPay: clamped,
          selected: clamped > 0 ? true : ward.selected,
        };
      }),
    );
  };

  const payFullBalanceForWard = (id) => {
    updateCurrentWards((current) =>
      current.map((ward) =>
        ward.id === id
          ? { ...ward, selected: true, amountToPay: getNetDue(ward) }
          : ward
      ),
    );
  };

  const selectedWards = useMemo(
    () => wards.filter((w) => w.selected && w.amountToPay > 0),
    [wards],
  );

  const totalNetBalance = useMemo(
    () => wards.reduce((sum, w) => sum + getNetDue(w), 0),
    [wards],
  );

  const consolidatedTotal = useMemo(
    () => selectedWards.reduce((sum, w) => sum + Number(w.amountToPay || 0), 0),
    [selectedWards],
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (consolidatedTotal <= 0) return;

    const receipt = {
      receiptId: `RCP-FAM-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: new Date().toLocaleString("en-NG"),
      familyId: activeFamily.familyId,
      guardian: `${activeFamily.guardianName} (${activeFamily.phone})`,
      paymentMethod,
      reference: reference.trim() || "Not provided",
      totalPaid: consolidatedTotal,
      allocations: selectedWards.map((w) => ({
        studentId: w.studentId,
        fullName: w.fullName,
        className: w.className,
        amountPaid: w.amountToPay,
        remainingAfterPayment: Math.max(0, getNetDue(w) - w.amountToPay),
      })),
    };

    setLastReceipt(receipt);
    setReference("");
    if (typeof onSubmitPayment === "function") {
      onSubmitPayment(receipt);
    }
    if (typeof onPaymentRecorded === "function") {
      onPaymentRecorded(receipt);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">
              {isParentScoped ? "Pay for My Wards" : "Pay for Multiple Wards"}
            </h2>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
              Multi-Class Consolidated Checkout
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {isParentScoped
              ? "Select your linked wards across classes, adjust amounts, and submit a single consolidated payment."
              : "Search or switch between families, select siblings across different classes, and post split credits in one payment."}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/70 bg-slate-50 px-4 py-2.5 text-right">
          <div className="text-xs font-medium text-slate-500">
            Total Outstanding ({wards.length} {wards.length === 1 ? "Ward" : "Wards"})
          </div>
          <div className="text-lg font-bold text-slate-900">
            {formatNaira(totalNetBalance)}
          </div>
        </div>
      </div>

      {/* Family Search & Quick Switcher */}
      <div className="mt-5 space-y-3 rounded-xl border border-slate-200/70 bg-slate-50/80 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          {!isParentScoped ? (
            <div className="flex-1">
              <label
                htmlFor="family-search"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Search Parent / Family Account
              </label>
              <input
                id="family-search"
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search Okafor, Mohammed, Adebayo, Lawal, phone, ward, or class..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-blue-700 focus:outline-none"
              />
            </div>
          ) : (
            <div className="grid flex-1 gap-3 sm:grid-cols-[1fr_220px]">
              <div className="text-xs font-semibold text-slate-600 sm:col-span-2">
                Showing linked wards for <span className="text-slate-900">{activeFamily.guardianName}</span>
              </div>
              <div>
                <label htmlFor="ward-search" className="block text-xs font-semibold text-slate-600">Search by student name or ID</label>
                <input id="ward-search" type="search" value={wardSearchQuery} onChange={(event) => setWardSearchQuery(event.target.value)} placeholder="Enter student name or ID" className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-700 focus:outline-none" />
              </div>
              <div>
                <label htmlFor="ward-class-filter" className="block text-xs font-semibold text-slate-600">Filter by class</label>
                <select id="ward-class-filter" value={wardClassFilter} onChange={(event) => setWardClassFilter(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-700 focus:outline-none">
                  {wardClassOptions.map((className) => <option key={className} value={className}>{className}</option>)}
                </select>
              </div>
              <p className="text-xs text-slate-500 sm:col-span-2">Showing {visibleWards.length} of {wards.length} linked {wards.length === 1 ? "ward" : "wards"}.</p>
            </div>
          )}

          <button
            type="button"
            onClick={toggleSelectAll}
            className="rounded-lg border border-blue-800/20 bg-white px-3.5 py-2 text-xs font-semibold text-blue-900 transition hover:bg-blue-50"
          >
            {allSelected ? "Uncheck All Wards" : "Select All Wards"}
          </button>
        </div>

        {/* Quick Family Switcher Pills (Admin view only) */}
        {!isParentScoped && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500">
              Switch Family:
            </span>
            {matchingFamilies.length > 0 ? (
              matchingFamilies.map((fam) => {
                const isActive = fam.familyId === activeFamily.familyId;
                return (
                  <button
                    key={fam.familyId}
                    type="button"
                    onClick={() => handleSelectFamily(fam.familyId)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      isActive
                        ? "border-blue-900 bg-blue-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-blue-800 hover:text-blue-900"
                    }`}
                  >
                    {fam.familyName} ({fam.wards.length})
                  </button>
                );
              })
            ) : (
              <span className="text-xs text-amber-700">
                No matching families found for &ldquo;{searchQuery}&rdquo;.
              </span>
            )}
          </div>
        )}

        {/* Active Guardian Banner */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-white px-3.5 py-2.5 text-xs text-slate-700">
          <div>
            <span className="font-bold text-slate-900">
              {activeFamily.guardianName}
            </span>{" "}
            <span className="text-slate-400">•</span>{" "}
            <span>{activeFamily.familyId}</span>
          </div>
          <div className="text-slate-600">
            {activeFamily.phone}
            {activeFamily.email ? ` • ${activeFamily.email}` : ""}
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* Ward Selection Cards */}
        <div className="space-y-3.5 lg:col-span-7">
          {visibleWards.length === 0 && (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
              No linked ward matches your search. Try another name, ID, or class.
            </p>
          )}
          {visibleWards.map((ward) => {
            const netDue = getNetDue(ward);
            return (
              <article key={ward.id} className={`rounded-xl border p-4 transition ${ward.selected ? "border-blue-800/40 bg-blue-50/30" : "border-slate-200 bg-white"}`}>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <input type="checkbox" checked={ward.selected} onChange={() => toggleWard(ward.id)} disabled={ward.balanceAvailable === false || netDue <= 0} aria-label={`Select payment for ${ward.fullName}`} className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-800 focus:ring-blue-800 disabled:cursor-not-allowed" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-bold text-slate-900">{ward.fullName}</span>
                        <span className="rounded-md bg-blue-900 px-2.5 py-0.5 text-xs font-semibold text-white">{ward.className}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">Student ID: {ward.studentId} <span aria-hidden="true">•</span> {ward.feeLabel}</p>
                      <p className="mt-2 text-sm text-slate-600">
                        Amount owed: <strong className="text-slate-950">{ward.balanceAvailable === false ? "Balance unavailable — contact the school office" : formatNaira(netDue)}</strong>
                      </p>
                    </div>
                  </div>
                  <div className="w-full shrink-0 sm:w-48">
                    <div className="flex items-center justify-between">
                      <label htmlFor={`pay-${ward.id}`} className="text-xs font-semibold text-slate-600">Amount to pay</label>
                      <button type="button" onClick={() => payFullBalanceForWard(ward.id)} disabled={ward.balanceAvailable === false || netDue <= 0} className="text-xs font-semibold text-blue-800 hover:underline disabled:cursor-not-allowed disabled:text-slate-400">Pay full amount</button>
                    </div>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">₦</span>
                      <input id={`pay-${ward.id}`} type="text" inputMode="numeric" value={ward.amountToPay || ""} onChange={(event) => handleAmountChange(ward.id, event.target.value)} disabled={ward.balanceAvailable === false || netDue <= 0} placeholder={ward.balanceAvailable === false ? "Balance unavailable" : "Enter amount"} className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-right text-sm font-bold text-slate-900 focus:border-blue-800 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Consolidated Summary & Checkout */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Payment Summary
            </h3>

            <div className="mt-4 space-y-2.5 border-b border-slate-200 pb-4 text-sm">
              {selectedWards.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No wards selected with a payment amount.
                </p>
              ) : (
                selectedWards.map((ward) => (
                  <div
                    key={ward.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-medium text-slate-800">
                        {ward.fullName}
                      </div>
                      <div className="text-xs text-slate-500">{ward.className}</div>
                    </div>
                    <div className="shrink-0 font-semibold text-slate-900">
                      {formatNaira(ward.amountToPay)}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 flex flex-col gap-1 border-b border-slate-200 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Consolidated Total
              </span>
              <span className="text-2xl font-extrabold text-blue-950">
                {formatNaira(consolidatedTotal)}
              </span>
            </div>

            {/* Payment Method */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-600">
                Payment Channel
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-lg border px-2.5 py-2 text-center text-xs font-semibold leading-snug transition ${
                      paymentMethod === method
                        ? "border-blue-900 bg-blue-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* Reference */}
            <div className="mt-4">
              <label
                htmlFor="payment-ref"
                className="block text-xs font-semibold text-slate-600"
              >
                Teller / Gateway Reference
              </label>
              <input
                id="payment-ref"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. TRF-9843120"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-800 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={consolidatedTotal <= 0}
            className="mt-6 w-full rounded-xl bg-blue-900 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Review payment ({formatNaira(consolidatedTotal)})
          </button>
        </div>
      </form>

      {/* Split Receipt Confirmation */}
      {lastReceipt && (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-emerald-900">
              Consolidated Receipt Generated: {lastReceipt.receiptId}
            </span>
            <span className="text-xs font-semibold text-emerald-800">
              {lastReceipt.paymentMethod} • Ref: {lastReceipt.reference}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            <strong>{lastReceipt.guardian}</strong> — Total Paid:{" "}
            <strong>{formatNaira(lastReceipt.totalPaid)}</strong>. Split credits
            posted to each ward&apos;s individual fees ledger:
          </p>
          <ul className="mt-2 space-y-1 text-xs">
            {lastReceipt.allocations.map((item) => (
              <li key={item.studentId} className="flex justify-between gap-2">
                <span>
                  <strong>{item.fullName}</strong> ({item.className})
                </span>
                <span>
                  Credited <strong>{formatNaira(item.amountPaid)}</strong> •
                  Remaining Due: {formatNaira(item.remainingAfterPayment)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}




