import { useEffect, useState, useCallback, useMemo } from "react";
import {
  getAppointments,
  getAvailability,
  createAppointment,
  confirmAppointment,
  rescheduleAppointment,
  cancelAppointment,
  updateAppointmentStatus,
  getAppointmentHistory,
} from "../../services/appointmentApi";
import { getServices } from "../../services/serviceApi";
import { getStaff } from "../../services/Staffapi";
import { getCustomers } from "../../services/customerApi";
import { useAuth } from "../../context/AuthContext";
import { getApiList, getApiMeta } from "../../services/api";

const STATUS_STYLE = {
  confirmed: {
    badge: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    label: "Confirmed",
  },
  pending: {
    badge: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
    label: "Pending",
  },
  checked_in: {
    badge: "bg-sky-50 text-sky-700",
    dot: "bg-sky-500",
    label: "Checked In",
  },
  in_service: {
    badge: "bg-violet-50 text-violet-700",
    dot: "bg-violet-500",
    label: "In Service",
  },
  completed: {
    badge: "bg-stone-100 text-stone-700",
    dot: "bg-stone-500",
    label: "Completed",
  },
  cancelled: {
    badge: "bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
    label: "Cancelled",
  },
  no_show: {
    badge: "bg-orange-50 text-orange-700",
    dot: "bg-orange-500",
    label: "No Show",
  },
};

const NEXT_STATUS_OPTIONS = {
  confirmed: ["checked_in", "no_show", "cancelled"],
  checked_in: ["in_service", "cancelled"],
  in_service: ["completed"],
};

function getAptId(apt) {
  return apt?.appointment_id ?? apt?.id;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function Appointment() {
  const { isAdmin, isReceptionist, isStylist, role } = useAuth();
  const canManageAll = isAdmin || isReceptionist;
  const canCreate = isAdmin || isReceptionist || role === "customer";

  const [appointments, setAppointments] = useState([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    per_page: 15,
    last_page: 1,
    total: 0,
  });

  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState("");

  // Reference lists for Create Modal
  const [services, setServices] = useState([]);
  const [stylists, setStylists] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Create Modal state
  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    customer_id: "",
    service_id: "",
    stylist_id: "",
    appointment_date: todayISO(),
    start_time: "",
  });
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Reschedule / Cancel Modal state
  const [modalAction, setModalAction] = useState(null); // { type: 'reschedule' | 'cancel', apt }
  const [actionForm, setActionForm] = useState({
    appointment_date: todayISO(),
    start_time: "10:00",
    stylist_id: "",
    reason: "",
    cancellation_reason: "",
  });

  // History Modal state
  const [historyApt, setHistoryApt] = useState(null);
  const [historyRows, setHistoryRows] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        per_page: 15,
        ...(statusFilter !== "all" ? { status: statusFilter } : {}),
        ...(dateFilter ? { date: dateFilter } : {}),
      };

      const payload = await getAppointments(params);
      const list = getApiList(payload, ["appointments"]);
      const responseMeta = getApiMeta(payload);

      setAppointments(list);
      setMeta({
        current_page: responseMeta.current_page ?? page,
        per_page: responseMeta.per_page ?? 15,
        last_page: responseMeta.last_page ?? 1,
        total: responseMeta.total ?? list.length,
      });
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to fetch appointments."
      );
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, dateFilter]);

  useEffect(() => {
    const request = setTimeout(() => { fetchAppointments(); }, 0);
    return () => clearTimeout(request);
  }, [fetchAppointments]);

  const openCreateModal = async () => {
    setFormError("");
    setSlots([]);
    setCreateForm({
      customer_id: "",
      service_id: "",
      stylist_id: "",
      appointment_date: dateFilter || todayISO(),
      start_time: "",
    });
    setCreateOpen(true);

    try {
      const [svcRes, styRes, custRes] = await Promise.all([
        getServices({ page: 1, per_page: 100, is_active: true }),
        getStaff({ page: 1, per_page: 100 }),
        canManageAll
          ? getCustomers({ page: 1, per_page: 100 })
          : Promise.resolve({ data: [] }),
      ]);

      const svcList = getApiList(svcRes, ["services"]);
      const styList = getApiList(styRes, ["stylists", "staff"]);
      const custList = getApiList(custRes, ["customers"]);

      setServices(svcList);
      setStylists(styList);
      setCustomers(custList);
    } catch {
      // Keep modal usable even if a helper list fails
    }
  };

  // Load available slots when service, stylist, and date are selected
  useEffect(() => {
    if (
      !createOpen ||
      !createForm.service_id ||
      !createForm.stylist_id ||
      !createForm.appointment_date
    ) {
      const clearTimer = setTimeout(() => { setSlots([]); }, 0);
      return () => clearTimeout(clearTimer);
    }

    let cancelled = false;
    const request = setTimeout(() => {
      setSlotsLoading(true);
      setFormError("");
      getAvailability({
        service_id: createForm.service_id,
        stylist_id: createForm.stylist_id,
        date: createForm.appointment_date,
      })
        .then((res) => {
          if (cancelled) return;
          const data = res?.data ?? res;
          const nextSlots = Array.isArray(data?.slots) ? data.slots : [];
          setSlots(nextSlots);
        })
        .catch((err) => {
          if (cancelled) return;
          setSlots([]);
          setFormError(
            err?.response?.data?.message ||
              err?.message ||
              "Could not load availability slots."
          );
        })
        .finally(() => {
          if (!cancelled) setSlotsLoading(false);
        });
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(request);
    };
  }, [
    createOpen,
    createForm.service_id,
    createForm.stylist_id,
    createForm.appointment_date,
  ]);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setFormError("");

      const payload = {
        service_id: Number(createForm.service_id),
        stylist_id: Number(createForm.stylist_id),
        appointment_date: createForm.appointment_date,
        start_time: createForm.start_time,
        ...(canManageAll && createForm.customer_id
          ? { customer_id: Number(createForm.customer_id) }
          : {}),
      };

      await createAppointment(payload);
      setCreateOpen(false);
      await fetchAppointments();
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      const firstValidation = apiErrors
        ? Object.values(apiErrors).flat()[0]
        : null;
      setFormError(
        firstValidation ||
          err?.response?.data?.message ||
          err?.message ||
          "Failed to create appointment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirm = async (apt) => {
    const id = getAptId(apt);
    if (!id) return;
    try {
      setActionLoadingId(id);
      setError("");
      await confirmAppointment(id);
      await fetchAppointments();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to confirm appointment."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleProgressStatus = async (apt, nextStatus) => {
    const id = getAptId(apt);
    if (!id || !nextStatus) return;
    try {
      setActionLoadingId(id);
      setError("");
      await updateAppointmentStatus(id, { status: nextStatus });
      await fetchAppointments();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to update status."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const openReschedule = (apt) => {
    setFormError("");
    setActionForm({
      appointment_date: apt.appointment_date ?? todayISO(),
      start_time: (apt.start_time ?? "10:00").slice(0, 5),
      stylist_id: String(apt.stylist_id ?? apt.stylist?.stylist_id ?? ""),
      reason: "",
      cancellation_reason: "",
    });
    setModalAction({ type: "reschedule", apt });
  };

  const openCancel = (apt) => {
    setFormError("");
    setActionForm({
      appointment_date: apt.appointment_date ?? todayISO(),
      start_time: (apt.start_time ?? "10:00").slice(0, 5),
      stylist_id: String(apt.stylist_id ?? apt.stylist?.stylist_id ?? ""),
      reason: "",
      cancellation_reason: "",
    });
    setModalAction({ type: "cancel", apt });
  };

  const handleActionSubmit = async (e) => {
    e.preventDefault();
    if (!modalAction?.apt) return;
    const id = getAptId(modalAction.apt);
    if (!id) return;

    try {
      setSubmitting(true);
      setFormError("");

      if (modalAction.type === "reschedule") {
        await rescheduleAppointment(id, {
          appointment_date: actionForm.appointment_date,
          start_time: actionForm.start_time,
          stylist_id: Number(actionForm.stylist_id),
          reason: actionForm.reason.trim(),
        });
      } else {
        await cancelAppointment(id, {
          cancellation_reason: actionForm.cancellation_reason.trim(),
        });
      }

      setModalAction(null);
      await fetchAppointments();
    } catch (err) {
      setFormError(
        err?.response?.data?.message ||
          err?.message ||
          "Action failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openHistory = async (apt) => {
    const id = getAptId(apt);
    if (!id) return;
    setHistoryApt(apt);
    setHistoryRows([]);
    setHistoryLoading(true);
    try {
      const res = await getAppointmentHistory(id);
      const rows = Array.isArray(res) ? res : res?.data ?? [];
      setHistoryRows(rows);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load status history."
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  const summary = useMemo(() => {
    const confirmedCount = appointments.filter(
      (a) => a.status === "confirmed"
    ).length;
    const pendingCount = appointments.filter(
      (a) => a.status === "pending"
    ).length;
    const noShowCount = appointments.filter(
      (a) => a.status === "no_show"
    ).length;
    const rate =
      appointments.length > 0
        ? `${((noShowCount / appointments.length) * 100).toFixed(1)}%`
        : "0.0%";

    return [
      { title: "Scheduled", value: String(meta.total), icon: "📅" },
      { title: "Confirmed", value: String(confirmedCount), icon: "✓" },
      { title: "Pending", value: String(pendingCount), icon: "◷" },
      { title: "No-Show Rate", value: rate, icon: "↗" },
    ];
  }, [appointments, meta.total]);

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Appointments
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Manage bookings, stylist assignments, and check-in status
          </p>
        </div>

        {canCreate && (
          <button
            type="button"
            onClick={openCreateModal}
            className="w-full sm:w-auto cursor-pointer rounded-[10px] bg-[#855A33] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#704927]"
          >
            + New appointment
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {summary.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-2 rounded-[15px] border border-gray-200 bg-white p-3 sm:p-5 transition hover:shadow-sm"
          >
            <div className="min-w-0">
              <p className="mb-3 text-xs sm:text-sm font-medium text-stone-500">
                {item.title}
              </p>
              <p className="text-xl sm:text-2xl font-semibold">{item.value}</p>
            </div>
            <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5EDE5] text-lg sm:text-xl text-[#855A33]">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchAppointments}
            className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-medium hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Appointment Table Section */}
      <div className="w-full overflow-hidden rounded-[12px] border border-gray-200 bg-white">
        {/* Filter Header */}
        <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {[
              { key: "all", label: `All (${meta.total})` },
              { key: "pending", label: "Pending" },
              { key: "confirmed", label: "Confirmed" },
              { key: "checked_in", label: "Checked In" },
              { key: "in_service", label: "In Service" },
              { key: "completed", label: "Completed" },
              { key: "cancelled", label: "Cancelled" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setPage(1);
                  setStatusFilter(tab.key);
                }}
                className={`shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs sm:text-sm transition ${
                  statusFilter === tab.key
                    ? "bg-[#855A33] text-white"
                    : "bg-gray-100 text-stone-600 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setPage(1);
                setDateFilter(e.target.value);
              }}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs sm:text-sm text-stone-700"
            />
            {dateFilter && (
              <button
                type="button"
                onClick={() => {
                  setPage(1);
                  setDateFilter("");
                }}
                className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs text-stone-600 hover:bg-gray-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-y border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="px-5 py-4">Date &amp; Time</th>
                <th className="px-5 py-4">Client</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Stylist</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4 text-right">Price</th>
                <th className="px-5 py-4 text-center">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-stone-500">
                    Loading appointments...
                  </td>
                </tr>
              ) : appointments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-stone-400">
                    No appointments found.
                  </td>
                </tr>
              ) : (
                appointments.map((item) => {
                  const id = getAptId(item);
                  const st = STATUS_STYLE[item.status] ?? {
                    badge: "bg-stone-100 text-stone-700",
                    dot: "bg-stone-400",
                    label: item.status ?? "Unknown",
                  };
                  const clientName =
                    item.customer?.full_name ??
                    item.customer_name ??
                    `Customer #${item.customer_id ?? ""}`;
                  const stylistName =
                    item.stylist?.full_name ??
                    item.stylist_name ??
                    `Stylist #${item.stylist_id ?? ""}`;
                  const serviceName =
                    item.service?.service_name ??
                    item.service_name ??
                    `Service #${item.service_id ?? ""}`;
                  const duration =
                    item.service?.duration ?? item.duration ?? "—";
                  const price =
                    item.service?.price != null
                      ? `$${Number(item.service.price).toFixed(2)}`
                      : "—";
                  const nextStatuses = NEXT_STATUS_OPTIONS[item.status] ?? [];
                  const busy = actionLoadingId === id;

                  return (
                    <tr key={id} className="transition-colors hover:bg-gray-50">
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="font-semibold text-gray-900">
                          {item.start_time} – {item.end_time}
                        </div>
                        <div className="text-xs text-stone-500">
                          {item.appointment_date}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                        {clientName}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {serviceName}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {stylistName}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                        {duration === "—" ? "—" : `${duration} min`}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-gray-900">
                        {price}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${st.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                          {st.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          {canManageAll && item.status === "pending" && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleConfirm(item)}
                              className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                              Confirm
                            </button>
                          )}

                          {(canManageAll || isStylist) &&
                            nextStatuses.length > 0 && (
                              <select
                                disabled={busy}
                                defaultValue=""
                                onChange={(e) => {
                                  if (e.target.value) {
                                    handleProgressStatus(item, e.target.value);
                                    e.target.value = "";
                                  }
                                }}
                                className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs text-stone-700"
                              >
                                <option value="">Status...</option>
                                {nextStatuses.map((ns) => (
                                  <option key={ns} value={ns}>
                                    {ns}
                                  </option>
                                ))}
                              </select>
                            )}

                          {item.status !== "completed" &&
                            item.status !== "cancelled" && (
                              <>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => openReschedule(item)}
                                  className="rounded-lg border border-gray-200 px-2.5 py-1 text-xs text-stone-700 hover:bg-gray-100"
                                >
                                  Reschedule
                                </button>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => openCancel(item)}
                                  className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs text-rose-700 hover:bg-rose-100"
                                >
                                  Cancel
                                </button>
                              </>
                            )}

                          {canManageAll && (
                            <button
                              type="button"
                              onClick={() => openHistory(item)}
                              className="rounded-lg border border-gray-200 px-2 py-1 text-xs text-stone-500 hover:bg-gray-100"
                            >
                              History
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-gray-200 p-4">
          <p className="text-xs sm:text-sm text-stone-500">
            Showing {appointments.length} of {meta.total} appointments
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={meta.current_page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs sm:text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-2 text-xs sm:text-sm text-stone-600">
              Page {meta.current_page} / {meta.last_page}
            </span>
            <button
              type="button"
              disabled={meta.current_page >= meta.last_page}
              onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs sm:text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Create Appointment Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleCreateSubmit}
            className="w-full max-w-md space-y-3.5 rounded-2xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              New Appointment
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            {canManageAll && (
              <select
                required
                value={createForm.customer_id}
                onChange={(e) =>
                  setCreateForm({ ...createForm, customer_id: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="">Select customer...</option>
                {customers.map((c) => (
                  <option
                    key={c.customer_id ?? c.id}
                    value={c.customer_id ?? c.id}
                  >
                    {c.full_name ?? c.name} ({c.phone})
                  </option>
                ))}
              </select>
            )}

            <select
              required
              value={createForm.service_id}
              onChange={(e) =>
                setCreateForm({
                  ...createForm,
                  service_id: e.target.value,
                  start_time: "",
                })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">Select service...</option>
              {services.map((s) => (
                <option key={s.service_id ?? s.id} value={s.service_id ?? s.id}>
                  {s.service_name ?? s.name} ({s.duration} min — ${s.price})
                </option>
              ))}
            </select>

            <select
              required
              value={createForm.stylist_id}
              onChange={(e) =>
                setCreateForm({
                  ...createForm,
                  stylist_id: e.target.value,
                  start_time: "",
                })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">Select stylist...</option>
              {stylists.map((st) => (
                <option
                  key={st.stylist_id ?? st.id}
                  value={st.stylist_id ?? st.id}
                >
                  {st.full_name ?? st.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              required
              value={createForm.appointment_date}
              onChange={(e) =>
                setCreateForm({
                  ...createForm,
                  appointment_date: e.target.value,
                  start_time: "",
                })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <div>
              <label className="mb-1 block text-xs font-medium text-stone-600">
                Available Time Slots
              </label>
              {slotsLoading ? (
                <p className="text-xs text-stone-400">Checking slots...</p>
              ) : slots.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {slots.map((slot) => {
                    const active = createForm.start_time === slot.start_time;
                    return (
                      <button
                        key={slot.start_time}
                        type="button"
                        onClick={() =>
                          setCreateForm({
                            ...createForm,
                            start_time: slot.start_time,
                          })
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          active
                            ? "border-[#855A33] bg-[#855A33] text-white"
                            : "border-gray-200 bg-white text-stone-700 hover:bg-gray-50"
                        }`}
                      >
                        {slot.start_time} – {slot.end_time}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <input
                  type="time"
                  required
                  value={createForm.start_time}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, start_time: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !createForm.start_time}
                className="rounded-lg bg-[#855A33] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reschedule / Cancel Modal */}
      {modalAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleActionSubmit}
            className="w-full max-w-md space-y-3.5 rounded-2xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              {modalAction.type === "reschedule"
                ? "Reschedule Appointment"
                : "Cancel Appointment"}
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            {modalAction.type === "reschedule" ? (
              <>
                <input
                  type="date"
                  required
                  value={actionForm.appointment_date}
                  onChange={(e) =>
                    setActionForm({
                      ...actionForm,
                      appointment_date: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <input
                  type="time"
                  required
                  value={actionForm.start_time}
                  onChange={(e) =>
                    setActionForm({ ...actionForm, start_time: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Reason for rescheduling"
                  value={actionForm.reason}
                  onChange={(e) =>
                    setActionForm({ ...actionForm, reason: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </>
            ) : (
              <input
                type="text"
                required
                placeholder="Cancellation reason"
                value={actionForm.cancellation_reason}
                onChange={(e) =>
                  setActionForm({
                    ...actionForm,
                    cancellation_reason: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalAction(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#855A33] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* History Modal */}
      {historyApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-stone-900">
                Status History #{getAptId(historyApt)}
              </h2>
              <button
                type="button"
                onClick={() => setHistoryApt(null)}
                className="rounded-lg border border-gray-200 px-2.5 py-1 text-xs"
              >
                Close
              </button>
            </div>

            {historyLoading ? (
              <p className="text-xs text-stone-400">Loading history...</p>
            ) : historyRows.length > 0 ? (
              <ul className="max-h-64 divide-y divide-gray-100 overflow-y-auto text-xs">
                {historyRows.map((h) => (
                  <li key={h.history_id ?? h.id} className="py-2.5">
                    <div className="font-medium text-stone-900">
                      {h.old_status ?? "new"} → {h.new_status}
                    </div>
                    <div className="text-stone-500">{h.changed_at}</div>
                    {h.reason && (
                      <div className="text-stone-600">Reason: {h.reason}</div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-stone-400">No history records.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointment;
