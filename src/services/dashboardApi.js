import api from "./api";
import { toLocalDateISO } from "../utils/date";

const isoDay = (d = new Date()) => toLocalDateISO(d);

const unwrap = (res) => res?.data ?? res;

const toArray = (payload, keys = []) => {
  if (Array.isArray(payload)) return payload;
  for (const key of keys) {
    if (Array.isArray(payload?.[key])) return payload[key];
  }
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.data)) return payload.data.data;
  return [];
};

const toTotal = (payload, fallback = 0) => {
  const n =
    payload?.meta?.total ??
    payload?.total ??
    payload?.data?.meta?.total ??
    payload?.data?.total;
  const parsed = Number(n);
  return Number.isFinite(parsed) ? parsed : toArray(payload).length || fallback;
};

export function getRangeForPeriod(period = "This Week") {
  const end = new Date();
  const start = new Date();

  if (period === "This Week") {
    start.setDate(end.getDate() - 6);
    return {
      from: isoDay(start),
      to: isoDay(end),
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    };
  }

  if (period === "This Year") {
    start.setMonth(end.getMonth() - 11);
    return {
      from: isoDay(start),
      to: isoDay(end),
      labels: ["Q1", "Q2", "Q3", "Q4"],
    };
  }

  start.setDate(end.getDate() - 29);
  return {
    from: isoDay(start),
    to: isoDay(end),
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
  };
}

export async function fetchDashboardKpis(date = isoDay()) {
  const results = await Promise.allSettled([
    api.get("/reports/daily", { params: { date } }),
    api.get("/appointments", { params: { date, per_page: 30 } }),
    api.get("/customers", { params: { per_page: 1 } }),
    api.get("/stylists", { params: { per_page: 1 } }),
  ]);

  const [dailyR, aptR, custR, staffR] = results;
  const failures = results.flatMap((result, index) => result.status === "rejected"
    ? [["daily report", "appointments", "customers", "stylists"][index]]
    : []);

  const dailyBody = dailyR.status === "fulfilled" ? unwrap(dailyR.value) : {};
  const dailyData = dailyBody?.data ?? dailyBody ?? {};

  const aptBody = aptR.status === "fulfilled" ? unwrap(aptR.value) : {};
  const todayAppointments = toArray(aptBody, ["appointments"]);

  const todayRevenue = Number(
    dailyData?.net_revenue ?? dailyData?.revenue ?? dailyData?.total_revenue ?? 0
  );

  const confirmedOrActive = todayAppointments.filter((item) =>
    ["confirmed", "checked_in", "in_service", "completed"].includes(item?.status)
  ).length;

  return {
    todayRevenue,
    todayAppointmentsCount: Number(
      dailyData?.total_appointments ?? toTotal(aptBody, todayAppointments.length)
    ),
    confirmedOrActive,
    customersCount:
      custR.status === "fulfilled" ? toTotal(unwrap(custR.value)) : 0,
    stylistsCount:
      staffR.status === "fulfilled" ? toTotal(unwrap(staffR.value)) : 0,
    todayAppointments,
    failures,
  };
}

export async function fetchRevenueSeries(period = "This Week", isAdmin = true) {
  const range = getRangeForPeriod(period);

  if (!isAdmin) {
    return { labels: range.labels, values: [] };
  }

  try {
    const res = await api.get("/reports/revenue", {
      params: { from: range.from, to: range.to },
    });
    const body = unwrap(res);
    const rows = toArray(body, ["days", "rows", "breakdown"]);

    if (rows.length === 0) {
      return { labels: range.labels, values: [] };
    }

    return {
      labels: rows.map((r, idx) =>
        String(r?.date ?? r?.day ?? range.labels[idx] ?? "").slice(5)
      ),
      values: rows.map((r) =>
        Number(r?.net_revenue ?? r?.net ?? r?.revenue ?? r?.total_revenue ?? 0)
      ),
    };
  } catch (error) {
    return { labels: range.labels, values: [], error: error?.message || "Revenue data is unavailable." };
  }
}

export async function fetchPeriodAnalytics(period = "This Month") {
  const range = getRangeForPeriod(period);

  const [aptR, payR] = await Promise.allSettled([
    api.get("/appointments", {
      params: { from: range.from, to: range.to, per_page: 100 },
    }),
    api.get("/payments", {
      params: { from: range.from, to: range.to, per_page: 100 },
    }),
  ]);

  const appointments =
    aptR.status === "fulfilled"
      ? toArray(unwrap(aptR.value), ["appointments"])
      : [];
  const payments =
    payR.status === "fulfilled"
      ? toArray(unwrap(payR.value), ["payments"])
      : [];

  const failures = [aptR, payR].flatMap((result, index) => result.status === "rejected"
    ? [["appointments", "payments"][index]]
    : []);
  return { appointments, payments, failures };
}
