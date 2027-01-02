import { useMemo, useState } from "react";

const INITIAL_ROWS = [
  { date: "Mon, Nov 9", shortLabel: "Mon 9", visits: 12, net: 680, stylist: "Jessica", method: "Card" },
  { date: "Tue, Nov 10", shortLabel: "Tue 10", visits: 14, net: 820, stylist: "Sophia", method: "Cash" },
  { date: "Wed, Nov 11", shortLabel: "Wed 11", visits: 13, net: 760, stylist: "Jessica", method: "Card" },
  { date: "Thu, Nov 12", shortLabel: "Thu 12", visits: 17, net: 1040, stylist: "Emma", method: "Card" },
  { date: "Fri, Nov 13", shortLabel: "Fri 13", visits: 15, net: 920, stylist: "Sophia", method: "Bank Transfer" },
  { date: "Sat, Nov 14", shortLabel: "Sat 14", visits: 21, net: 1320, stylist: "Jessica", method: "Card" },
  { date: "Sun, Nov 15", shortLabel: "Sun 15", visits: 20, net: 1260, stylist: "Emma", method: "Cash" },
];

const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

function DailyRevenueChart({ rows }) {
  const maxVal = 1500;
  const width = 760;
  const height = 220;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 16;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = rows.map((row, idx) => {
    const x =
      rows.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx * plotW) / (rows.length - 1);
    const clamped = Math.min(Math.max(row.net, 0), maxVal);
    const y = padTop + plotH - (clamped / maxVal) * plotH;
    return { x, y, row };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`
      : "";

  const ticks = [
    { label: "$1500", val: 1500 },
    { label: "$1000", val: 1000 },
    { label: "$500", val: 500 },
    { label: "$0", val: 0 },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[620px]">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-[220px] w-full">
          <defs>
            <linearGradient id="dailyRevGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9B6A43" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#9B6A43" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {ticks.map((tick) => {
            const y = padTop + plotH - (tick.val / maxVal) * plotH;
            return (
              <g key={tick.label}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#ECE7E2"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-stone-400 text-xs"
                >
                  {tick.label}
                </text>
              </g>
            );
          })}

          {points.length > 0 && (
            <>
              <path d={areaPath} fill="url(#dailyRevGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="#9B6A43"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}

          {points.map((p) => (
            <g key={p.row.date}>
              <circle
                cx={p.x}
                cy={p.y}
                r="4"
                fill="#9B6A43"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <text
                x={p.x}
                y={height - 10}
                textAnchor="middle"
                className="fill-stone-500 text-xs"
              >
                {p.row.shortLabel}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function RevenueReport() {
  const [dateRange, setDateRange] = useState("Nov 9, 2026 → Nov 15, 2026");
  const [stylist, setStylist] = useState("All stylists");
  const [paymentMethod, setPaymentMethod] = useState("All payment methods");
  const [appliedFilters, setAppliedFilters] = useState({
    stylist: "All stylists",
    method: "All payment methods",
  });

  const filteredRows = useMemo(() => {
    return INITIAL_ROWS.filter((row) => {
      const matchStylist =
        appliedFilters.stylist === "All stylists" || row.stylist === appliedFilters.stylist;
      const matchMethod =
        appliedFilters.method === "All payment methods" || row.method === appliedFilters.method;
      return matchStylist && matchMethod;
    });
  }, [appliedFilters]);

  const totals = useMemo(() => {
    const net = filteredRows.reduce((sum, r) => sum + r.net, 0);
    const visits = filteredRows.reduce((sum, r) => sum + r.visits, 0);
    const tax = net * 0.05;
    const gross = net + tax;
    const avg = visits > 0 ? net / visits : 0;
    return { net, visits, tax, gross, avg };
  }, [filteredRows]);

  const handleApplyFilters = () => {
    setAppliedFilters({ stylist, method: paymentMethod });
  };

  const handleExportCsv = () => {
    const headers = ["Date", "Completed visits", "Net revenue", "Tax (5%)", "Gross collected"];
    const lines = filteredRows.map((r) => {
      const tax = r.net * 0.05;
      const gross = r.net + tax;
      return [r.date, r.visits, r.net.toFixed(2), tax.toFixed(2), gross.toFixed(2)].join(",");
    });
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "daily-revenue-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#855A33]">
            THE NUMBERS, BEAUTIFULLY CLEAR
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
            A healthy glow for your business.
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Track daily revenue and completed visits, with every detail accounted for.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex w-fit items-center gap-2 rounded-[10px] border border-stone-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-800 hover:bg-stone-50 transition"
        >
          <span>Export report</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-stone-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
          >
            <option>Nov 9, 2026 → Nov 15, 2026</option>
            <option>Nov 2, 2026 → Nov 8, 2026</option>
          </select>

          <select
            value={stylist}
            onChange={(e) => setStylist(e.target.value)}
            className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
          >
            <option>All stylists</option>
            <option>Jessica</option>
            <option>Sophia</option>
            <option>Emma</option>
          </select>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
          >
            <option>All payment methods</option>
            <option>Card</option>
            <option>Cash</option>
            <option>Bank Transfer</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleApplyFilters}
          className="rounded-[10px] bg-[#6E4726] px-5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#5A391D] transition"
        >
          Apply filters
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Net revenue</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {formatMoney(totals.net)}
          </p>
          <p className="mt-2 text-xs text-stone-400">Before tax</p>
        </div>

        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Completed visits</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {totals.visits}
          </p>
          <p className="mt-2 text-xs text-stone-400">Nov 9–15, 2026</p>
        </div>

        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Average service value</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {formatMoney(totals.avg)}
          </p>
          <p className="mt-2 text-xs text-stone-400">Net revenue / completed visits</p>
        </div>

        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Tax collected</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {formatMoney(totals.tax)}
          </p>
          <p className="mt-2 text-xs text-stone-400">5% sales tax</p>
        </div>
      </div>

      {/* Daily Revenue Chart */}
      <div className="rounded-[12px] border border-stone-200 bg-white p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-semibold text-stone-900">
            Daily revenue
          </h2>
          <span className="text-xs text-stone-400">USD · Net revenue</span>
        </div>

        <DailyRevenueChart rows={filteredRows} />
      </div>

      {/* Daily Breakdown Table */}
      <div className="overflow-hidden rounded-[12px] border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-2 px-5 py-4">
          <h2 className="text-sm sm:text-base font-semibold text-stone-900">
            Daily breakdown
          </h2>
          <span className="text-xs text-stone-400">{filteredRows.length} days · USD</span>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm text-stone-700">
            <thead>
              <tr className="border-y border-stone-200 bg-[#FAF7F5] text-stone-500">
                <th className="px-5 py-3.5 font-medium">Date</th>
                <th className="px-5 py-3.5 font-medium">Completed visits</th>
                <th className="px-5 py-3.5 font-medium">Net revenue</th>
                <th className="px-5 py-3.5 font-medium">Tax (5%)</th>
                <th className="px-5 py-3.5 font-medium">Gross collected</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-100">
              {filteredRows.map((row) => {
                const tax = row.net * 0.05;
                const gross = row.net + tax;
                return (
                  <tr key={row.date} className="hover:bg-stone-50/70">
                    <td className="px-5 py-3.5 text-stone-800">{row.date}</td>
                    <td className="px-5 py-3.5 text-stone-600">{row.visits}</td>
                    <td className="px-5 py-3.5 text-stone-800">{formatMoney(row.net)}</td>
                    <td className="px-5 py-3.5 text-stone-600">{formatMoney(tax)}</td>
                    <td className="px-5 py-3.5 text-stone-800">{formatMoney(gross)}</td>
                  </tr>
                );
              })}

              <tr className="bg-[#F6ECE6] font-semibold text-stone-900">
                <td className="px-5 py-3.5">Period total</td>
                <td className="px-5 py-3.5">{totals.visits}</td>
                <td className="px-5 py-3.5">{formatMoney(totals.net)}</td>
                <td className="px-5 py-3.5">{formatMoney(totals.tax)}</td>
                <td className="px-5 py-3.5">{formatMoney(totals.gross)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}