import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  fetchDashboardKpis,
  fetchPeriodAnalytics,
  fetchRevenueSeries,
  getRangeForPeriod,
} from "../../services/dashboardApi";

const BAR_COLORS = ["#6E4726", "#A67349", "#8A6D5B", "#D8C2B0"];
const PIE_COLORS = ["#6E4726", "#A67349", "#8A6D5B", "#EFE5DC"];

const formatUsd = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const getAvatarText = (name) =>
  String(name || "NA")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");

function MetricTile({ label, value, subtext, tag }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-stone-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-stone-900">{value}</p>
          <p className="mt-1 text-xs text-[#6E4726]">{subtext}</p>
        </div>
        <span className="rounded-xl bg-[#F5EDE5] px-2.5 py-1.5 text-[11px] font-semibold text-[#6E4726]">
          {tag}
        </span>
      </div>
    </div>
  );
}

function RevenueBars({ labels, values, loading }) {
  const maxValue = Math.max(
    1000,
    ...values.map((v) => Number(v) || 0)
  );

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-stone-400">
        Loading revenue chart...
      </div>
    );
  }

  if (!values.length) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-stone-400">
        No revenue series available for this range.
      </div>
    );
  }

  return (
    <div className="flex h-48 items-end gap-2.5 pt-4">
      {values.map((val, i) => {
        const pct = Math.max(4, Math.round((Number(val || 0) / maxValue) * 100));
        return (
          <div
            key={`${labels[i] ?? i}-${i}`}
            className="flex flex-1 flex-col items-center gap-2"
          >
            <span className="text-[10px] font-medium text-stone-500">
              ${Math.round(Number(val || 0))}
            </span>
            <div className="flex h-32 w-full items-end rounded-t-lg bg-[#F7F3EE] p-1">
              <div
                className="w-full rounded-t-md bg-[#6E4726] transition-all"
                style={{ height: `${pct}%` }}
              />
            </div>
            <span className="text-[11px] text-stone-500">{labels[i] ?? ""}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [revenuePeriod, setRevenuePeriod] = useState("This Week");
  const [analyticsPeriod, setAnalyticsPeriod] = useState("This Month");
  const [queueFilter, setQueueFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [kpis, setKpis] = useState({
    todayRevenue: 0,
    todayAppointmentsCount: 0,
    confirmedOrActive: 0,
    customersCount: 0,
    stylistsCount: 0,
    todayAppointments: [],
  });

  const [revenueSeries, setRevenueSeries] = useState({
    labels: getRangeForPeriod("This Week").labels,
    values: [],
  });

  const [analytics, setAnalytics] = useState({
    appointments: [],
    payments: [],
  });

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [kpiData, revData, periodData] = await Promise.all([
        fetchDashboardKpis(todayStr),
        fetchRevenueSeries(revenuePeriod, Boolean(isAdmin)),
        fetchPeriodAnalytics(analyticsPeriod),
      ]);
      setKpis(kpiData);
      setRevenueSeries(revData);
      setAnalytics(periodData);
      const failures = [
        ...(kpiData.failures ?? []),
        ...(periodData.failures ?? []),
        ...(revData.error ? ["revenue"] : []),
      ];
      setError(failures.length ? `Some dashboard data could not be loaded: ${failures.join(", ")}.` : "");
    } catch (err) {
      setError(err?.message || "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  }, [todayStr, revenuePeriod, analyticsPeriod, isAdmin]);

  useEffect(() => {
    const request = setTimeout(() => { loadAll(); }, 0);
    return () => clearTimeout(request);
  }, [loadAll]);

  const filteredQueue = useMemo(() => {
    const list = kpis.todayAppointments || [];
    if (queueFilter === "all") return list.slice(0, 6);
    return list.filter((a) => a?.status === queueFilter).slice(0, 6);
  }, [kpis.todayAppointments, queueFilter]);

  const topServices = useMemo(() => {
    const totals = new Map();
    for (const apt of analytics.appointments) {
      const name =
        apt?.service?.service_name ??
        apt?.service_name ??
        `Service #${apt?.service_id ?? ""}`;
      const price = Number(apt?.service?.price ?? apt?.price ?? 0);
      totals.set(name, (totals.get(name) || 0) + (Number.isFinite(price) ? price : 0));
    }

    const sorted = Array.from(totals.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    const max = sorted[0]?.[1] || 1;

    return sorted.map(([name, amount], idx) => ({
      name,
      amount,
      width: `${Math.max(14, Math.round((amount / max) * 100))}%`,
      color: BAR_COLORS[idx % BAR_COLORS.length],
    }));
  }, [analytics.appointments]);

  const paymentMix = useMemo(() => {
    const map = new Map();
    let total = 0;

    for (const p of analytics.payments) {
      const amt = Number(p?.amount ?? 0);
      if (!Number.isFinite(amt) || amt <= 0) continue;
      const method = String(p?.payment_method ?? "other").toUpperCase();
      map.set(method, (map.get(method) || 0) + amt);
      total += amt;
    }

    const slices = Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, amount], idx) => ({
        name,
        amount,
        pct: total > 0 ? Math.round((amount / total) * 100) : 0,
        color: PIE_COLORS[idx % PIE_COLORS.length],
      }));

    const stops = slices.reduce((result, slice) => {
      const end = result.position + slice.pct;
      return {
        position: end,
        values: [...result.values, `${slice.color} ${result.position}% ${end}%`],
      };
    }, { position: 0, values: [] }).values;

    return {
      total,
      slices,
      ring: stops.length ? `conic-gradient(${stops.join(", ")})` : "#F5EDE5",
    };
  }, [analytics.payments]);

  const userName = user?.full_name || user?.name || "Admin";

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Welcome back, {userName}
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Belle Studio operations for {todayStr}
          </p>
        </div>

        <button
          type="button"
          onClick={loadAll}
          disabled={loading}
          className="cursor-pointer rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50"
        >
          {loading ? "Syncing..." : "Sync data"}
        </button>
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{error}</span>
          <button type="button" onClick={loadAll} className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-medium">Retry</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricTile
          label="Today's Revenue"
          value={loading ? "..." : formatUsd(kpis.todayRevenue)}
          subtext="Daily net report"
          tag="USD"
        />
        <MetricTile
          label="Today's Bookings"
          value={loading ? "..." : String(kpis.todayAppointmentsCount)}
          subtext={`${kpis.confirmedOrActive} confirmed / active`}
          tag="APT"
        />
        <MetricTile
          label="Customers"
          value={loading ? "..." : String(kpis.customersCount)}
          subtext="Total profiles"
          tag="CRM"
        />
        <MetricTile
          label="Stylists"
          value={loading ? "..." : String(kpis.stylistsCount)}
          subtext="Salon team"
          tag="TEAM"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Today Queue */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Today&apos;s Queue</h2>
            <div className="flex items-center gap-1.5">
              {["all", "pending", "confirmed"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setQueueFilter(st)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs capitalize ${
                    queueFilter === st
                      ? "bg-[#6E4726] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {st}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigate("/dashboard/Appointment")}
                className="ml-1 cursor-pointer text-xs font-medium text-[#6E4726] hover:underline"
              >
                All
              </button>
            </div>
          </div>

          {loading ? (
            <p className="py-10 text-center text-sm text-stone-400">Loading...</p>
          ) : filteredQueue.length === 0 ? (
            <p className="py-10 text-center text-sm text-stone-500">
              No appointments match this filter.
            </p>
          ) : (
            <div className="divide-y divide-stone-100">
              {filteredQueue.map((apt, i) => {
                const client =
                  apt?.customer?.full_name ?? apt?.customer_name ?? "Customer";
                const service =
                  apt?.service?.service_name ?? apt?.service_name ?? "Service";
                return (
                  <div
                    key={apt?.appointment_id ?? apt?.id ?? i}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5EDE5] text-xs font-semibold text-[#6E4726]">
                        {getAvatarText(client)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-stone-900">
                          {client}
                        </p>
                        <p className="truncate text-xs text-stone-500">
                          {apt?.start_time ?? "--:--"} · {service}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs capitalize text-stone-700">
                      {String(apt?.status ?? "pending").replace("_", " ")}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Revenue Bars */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Revenue Trend</h2>
            <select
              value={revenuePeriod}
              onChange={(e) => setRevenuePeriod(e.target.value)}
              className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700"
            >
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>

          <RevenueBars
            labels={revenueSeries.labels}
            values={revenueSeries.values}
            loading={loading}
          />
        </section>

        {/* Services Leaderboard */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Top Services</h2>
            <select
              value={analyticsPeriod}
              onChange={(e) => setAnalyticsPeriod(e.target.value)}
              className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700"
            >
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>

          {loading ? (
            <p className="py-10 text-center text-sm text-stone-400">Loading...</p>
          ) : topServices.length === 0 ? (
            <p className="py-10 text-center text-sm text-stone-500">
              No service revenue in this window.
            </p>
          ) : (
            <div className="space-y-3.5">
              {topServices.map((s) => (
                <div key={s.name}>
                  <div className="mb-1 flex justify-between text-xs sm:text-sm">
                    <span className="font-medium text-stone-800">{s.name}</span>
                    <span className="font-semibold text-stone-900">
                      {formatUsd(s.amount)}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#F5EDE5]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: s.width, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Payment Methods Mix */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="mb-4 text-base font-semibold">Payment Mix</h2>

          <div className="flex flex-wrap items-center justify-around gap-6 py-2">
            <div
              className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
              style={{ background: paymentMix.ring }}
            >
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-sm font-semibold text-stone-900">
                  {loading ? "..." : `$${Math.round(paymentMix.total)}`}
                </span>
                <span className="text-[10px] text-stone-400">Total</span>
              </div>
            </div>

            <div className="min-w-[150px] flex-1 space-y-2.5 text-xs sm:text-sm">
              {paymentMix.slices.length === 0 ? (
                <p className="text-stone-400">No payments recorded.</p>
              ) : (
                paymentMix.slices.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-stone-600">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                    <span className="font-semibold text-stone-900">
                      {item.pct}%
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
