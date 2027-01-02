import { useCallback, useEffect, useMemo, useState } from "react";
import { getDailyReport, getRevenueReport } from "../../services/reportApi";
import { getStaff } from "../../services/Staffapi";
import { getServices } from "../../services/serviceApi";
import { useAuth } from "../../context/AuthContext";
import { getApiList } from "../../services/api";
import { toLocalDateISO } from "../../utils/date";

const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

function toDateISO(date) {
  return toLocalDateISO(date);
}

function getDefaultRange() {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 6);
  return { from: toDateISO(start), to: toDateISO(end) };
}

function normalizeDailyRows(payload, fallbackFrom, fallbackTo) {
  const root = payload?.data?.data ?? payload?.data ?? payload ?? {};
  const list = getApiList(root, ["days", "rows", "breakdown"]);

  if (list.length > 0) {
    return list.map((item, idx) => {
      const rawDate = item?.date ?? item?.day ?? `${fallbackFrom} #${idx + 1}`;
      const d = new Date(`${rawDate}T00:00:00`);
      const valid = !Number.isNaN(d.getTime());
      const net = Number(
        item?.net_revenue ?? item?.net ?? item?.revenue ?? item?.total_revenue ?? 0
      );
      const visits = Number(
        item?.completed_visits ?? item?.visits ?? item?.appointments_count ?? 0
      );
      const tax =
        item?.tax != null
          ? Number(item.tax)
          : item?.tax_amount != null
            ? Number(item.tax_amount)
            : net * 0.05;
      const gross =
        item?.gross_collected != null
          ? Number(item.gross_collected)
          : item?.gross != null
            ? Number(item.gross)
            : net + tax;

      return {
        date: valid
          ? d.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })
          : String(rawDate),
        shortLabel: valid
          ? d.toLocaleDateString("en-US", { weekday: "short", day: "numeric" })
          : String(rawDate),
        visits,
        net,
        tax,
        gross,
      };
    });
  }

  // បើ API ត្រឡប់តែ single-day summary ពី /reports/daily
  if (root && typeof root === "object" && Object.keys(root).length > 0) {
    const net = Number(root?.net_revenue ?? root?.revenue ?? root?.total_revenue ?? 0);
    const visits = Number(root?.completed_visits ?? root?.total_appointments ?? 0);
    const tax = Number(root?.tax ?? net * 0.05);
    const gross = Number(root?.gross_collected ?? net + tax);
    const label = root?.date ?? fallbackTo;
    return [
      {
        date: String(label),
        shortLabel: String(label).slice(5) || String(label),
        visits,
        net,
        tax,
        gross,
      },
    ];
  }

  return [];
}

function DailyRevenueChart({ rows }) {
  const maxVal = Math.max(
    1500,
    ...rows.map((r) => Math.ceil((Number(r.net) || 0) / 500) * 500)
  );
  const width = 760;
  const height = 220;
  const padLeft = 56;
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
    const clamped = Math.min(Math.max(Number(row.net) || 0, 0), maxVal);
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

  const ticks = [0, 0.33, 0.67, 1].map((ratio) => {
    const val = Math.round(maxVal * ratio);
    return { label: `$${val}`, val };
  }).reverse();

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

          {points.map((p, idx) => (
            <g key={`${p.row.date}-${idx}`}>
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
  const { isAdmin, isReceptionist } = useAuth();
  const initialRange = useMemo(() => getDefaultRange(), []);

  const [fromDate, setFromDate] = useState(initialRange.from);
  const [toDate, setToDate] = useState(initialRange.to);
  const [stylistId, setStylistId] = useState("");
  const [serviceId, setServiceId] = useState("");

  const [applied, setApplied] = useState({
    from: initialRange.from,
    to: initialRange.to,
    stylistId: "",
    serviceId: "",
  });

  const [stylists, setStylists] = useState([]);
  const [services, setServices] = useState([]);
  const [filtersError, setFiltersError] = useState("");
  const [filtersRetry, setFiltersRetry] = useState(0);

  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAdmin) return;
    Promise.all([
      getStaff({ per_page: 100 }),
      getServices({ per_page: 100 }),
    ]).then(([styRes, svcRes]) => {
      setStylists(getApiList(styRes, ["stylists", "staff"]));
      setServices(getApiList(svcRes, ["services"]));
      setFiltersError("");
    }).catch((requestError) => {
      setFiltersError(requestError?.message || "Could not load report filters.");
    });
  }, [isAdmin, filtersRetry]);

  const fetchReport = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!isAdmin && !isReceptionist) {
        setError("You do not have access to revenue reports.");
        setRows([]);
        return;
      }

      if (isAdmin) {
        const params = {
          from: applied.from,
          to: applied.to,
          ...(applied.stylistId ? { stylist_id: applied.stylistId } : {}),
          ...(applied.serviceId ? { service_id: applied.serviceId } : {}),
        };
        const payload = await getRevenueReport(params);
        const normalized = normalizeDailyRows(payload, applied.from, applied.to);
        setRows(normalized);
        setSummary(payload?.summary ?? payload?.totals ?? payload?.data?.summary ?? payload?.data?.totals ?? null);
      } else {
        const payload = await getDailyReport({ date: applied.to });
        const normalized = normalizeDailyRows(payload, applied.to, applied.to);
        setRows(normalized);
        setSummary(payload?.summary ?? payload?.data?.summary ?? null);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load revenue report."
      );
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [isAdmin, isReceptionist, applied]);

  useEffect(() => {
    const request = setTimeout(() => { fetchReport(); }, 0);
    return () => clearTimeout(request);
  }, [fetchReport]);

  const totals = useMemo(() => {
    const net =
      summary?.net_revenue != null
        ? Number(summary.net_revenue)
        : rows.reduce((sum, r) => sum + r.net, 0);
    const visits =
      summary?.completed_visits != null
        ? Number(summary.completed_visits)
        : rows.reduce((sum, r) => sum + r.visits, 0);
    const tax =
      summary?.tax != null
        ? Number(summary.tax)
        : rows.reduce((sum, r) => sum + r.tax, 0);
    const gross =
      summary?.gross_collected != null
        ? Number(summary.gross_collected)
        : rows.reduce((sum, r) => sum + r.gross, 0);
    const avg = visits > 0 ? net / visits : 0;
    return { net, visits, tax, gross, avg };
  }, [rows, summary]);

  const handleApplyFilters = () => {
    setApplied({
      from: fromDate,
      to: toDate,
      stylistId,
      serviceId,
    });
  };

  const handleExportCsv = () => {
    const headers = [
      "Date",
      "Completed visits",
      "Net revenue",
      "Tax (5%)",
      "Gross collected",
    ];
    const lines = rows.map((r) =>
      [
        `"${r.date}"`,
        r.visits,
        r.net.toFixed(2),
        r.tax.toFixed(2),
        r.gross.toFixed(2),
      ].join(",")
    );
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revenue-report-${applied.from}-to-${applied.to}.csv`;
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
            {isAdmin
              ? "Track daily revenue and completed visits across your selected period."
              : "Daily summary report for receptionist operations."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={rows.length === 0}
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-[10px] border border-stone-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-800 hover:bg-stone-50 transition disabled:opacity-50"
        >
          <span>Export report</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-stone-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && (
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
            />
          )}

          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
          />

          {isAdmin && (
            <>
              <select
                value={stylistId}
                onChange={(e) => setStylistId(e.target.value)}
                className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
              >
                <option value="">All stylists</option>
                {stylists.map((st) => (
                  <option
                    key={st.stylist_id ?? st.id}
                    value={st.stylist_id ?? st.id}
                  >
                    {st.full_name ?? st.name}
                  </option>
                ))}
              </select>

              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none focus:border-[#855A33]"
              >
                <option value="">All services</option>
                {services.map((svc) => (
                  <option
                    key={svc.service_id ?? svc.id}
                    value={svc.service_id ?? svc.id}
                  >
                    {svc.service_name ?? svc.name}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleApplyFilters}
          className="cursor-pointer rounded-[10px] bg-[#6E4726] px-5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#5A391D] transition"
        >
          Apply filters
        </button>
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchReport}
            className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-medium hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {filtersError && isAdmin && (
        <div className="flex items-center justify-between gap-3 rounded-[12px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span>{filtersError}</span>
          <button type="button" onClick={() => setFiltersRetry((value) => value + 1)} className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium">Retry filters</button>
        </div>
      )}

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Net revenue</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {loading ? "..." : formatMoney(totals.net)}
          </p>
          <p className="mt-2 text-xs text-stone-400">Before tax</p>
        </div>

        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Completed visits</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {loading ? "..." : totals.visits}
          </p>
          <p className="mt-2 text-xs text-stone-400">
            {isAdmin ? `${applied.from} → ${applied.to}` : applied.to}
          </p>
        </div>

        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Average service value</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {loading ? "..." : formatMoney(totals.avg)}
          </p>
          <p className="mt-2 text-xs text-stone-400">Net revenue / completed visits</p>
        </div>

        <div className="rounded-[15px] border border-stone-200 bg-white p-5">
          <p className="text-xs sm:text-sm text-stone-500">Tax collected</p>
          <p className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
            {loading ? "..." : formatMoney(totals.tax)}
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

        <DailyRevenueChart rows={rows} />
      </div>

      {/* Daily Breakdown Table */}
      <div className="overflow-hidden rounded-[12px] border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-2 px-5 py-4">
          <h2 className="text-sm sm:text-base font-semibold text-stone-900">
            Daily breakdown
          </h2>
          <span className="text-xs text-stone-400">{rows.length} days · USD</span>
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
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-stone-400">
                    Loading report...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-stone-400">
                    No report rows for this period.
                  </td>
                </tr>
              ) : (
                <>
                  {rows.map((row, idx) => (
                    <tr key={`${row.date}-${idx}`} className="hover:bg-stone-50/70">
                      <td className="px-5 py-3.5 text-stone-800">{row.date}</td>
                      <td className="px-5 py-3.5 text-stone-600">{row.visits}</td>
                      <td className="px-5 py-3.5 text-stone-800">
                        {formatMoney(row.net)}
                      </td>
                      <td className="px-5 py-3.5 text-stone-600">
                        {formatMoney(row.tax)}
                      </td>
                      <td className="px-5 py-3.5 text-stone-800">
                        {formatMoney(row.gross)}
                      </td>
                    </tr>
                  ))}

                  <tr className="bg-[#F6ECE6] font-semibold text-stone-900">
                    <td className="px-5 py-3.5">Period total</td>
                    <td className="px-5 py-3.5">{totals.visits}</td>
                    <td className="px-5 py-3.5">{formatMoney(totals.net)}</td>
                    <td className="px-5 py-3.5">{formatMoney(totals.tax)}</td>
                    <td className="px-5 py-3.5">{formatMoney(totals.gross)}</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
