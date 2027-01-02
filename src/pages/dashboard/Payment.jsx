import { useEffect, useState, useCallback, useMemo } from "react";
import {
  getPayments,
  recordAppointmentPayment,
} from "../../services/paymentApi";
import { getAppointments } from "../../services/appointmentApi";
import { useAuth } from "../../context/AuthContext";
import { getApiList, getApiMeta } from "../../services/api";

function getPaymentId(item, index) {
  return item?.payment_id ?? item?.id ?? index;
}

function getAptId(apt) {
  return apt?.appointment_id ?? apt?.id;
}

function formatMethodLabel(method) {
  if (method === "card") return "Card";
  if (method === "qr") return "QR";
  if (method === "cash") return "Cash";
  return method || "—";
}

function getStatusBadge(status) {
  const normalized = (status || "").toLowerCase();
  if (normalized === "paid" || normalized === "settled") {
    return "bg-emerald-50 text-emerald-700";
  }
  if (normalized === "refunded") {
    return "bg-rose-50 text-rose-700";
  }
  return "bg-[#F5EDE5] text-stone-700";
}

function Payment() {
  const { isAdmin, isReceptionist } = useAuth();
  const canRecordPayment = isAdmin || isReceptionist;

  const [payments, setPayments] = useState([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    per_page: 15,
    last_page: 1,
    total: 0,
  });

  const [methodFilter, setMethodFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Record payment modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [aptLoading, setAptLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    appointment_id: "",
    amount: "",
    payment_method: "cash",
    note: "",
  });

  const fetchPayments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        per_page: 15,
        ...(methodFilter ? { payment_method: methodFilter } : {}),
        ...(fromDate ? { from: fromDate } : {}),
        ...(toDate ? { to: toDate } : {}),
      };

      const payload = await getPayments(params);
      const list = getApiList(payload, ["payments"]);
      const responseMeta = getApiMeta(payload);

      setPayments(list);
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
          "Failed to fetch payments."
      );
    } finally {
      setLoading(false);
    }
  }, [page, methodFilter, fromDate, toDate]);

  useEffect(() => {
    const request = setTimeout(() => { fetchPayments(); }, 0);
    return () => clearTimeout(request);
  }, [fetchPayments]);

  const summaryCards = useMemo(() => {
    const totals = { card: 0, qr: 0, cash: 0 };

    for (const item of payments) {
      const amt = Number(item?.amount ?? 0);
      if (!Number.isFinite(amt)) continue;
      const m = (item?.payment_method ?? "").toLowerCase();
      if (m === "card") totals.card += amt;
      else if (m === "qr") totals.qr += amt;
      else if (m === "cash") totals.cash += amt;
    }

    return [
      {
        key: "card",
        name: "Card Settlements",
        amount: totals.card.toFixed(2),
      },
      {
        key: "qr",
        name: "QR / Digital Wallets",
        amount: totals.qr.toFixed(2),
      },
      {
        key: "cash",
        name: "Cash Drawer",
        amount: totals.cash.toFixed(2),
      },
    ];
  }, [payments]);

  const openRecordModal = async () => {
    if (!canRecordPayment) return;
    setFormError("");
    setForm({
      appointment_id: "",
      amount: "",
      payment_method: "cash",
      note: "",
    });
    setModalOpen(true);
    setAptLoading(true);

    try {
      const [inServiceRes, completedRes] = await Promise.all([
        getAppointments({ status: "in_service", per_page: 50 }),
        getAppointments({ status: "completed", per_page: 50 }),
      ]);

      const listA = getApiList(inServiceRes, ["appointments"]);
      const listB = getApiList(completedRes, ["appointments"]);

      const merged = [...listA, ...listB];
      const uniqueMap = new Map();
      for (const apt of merged) {
        uniqueMap.set(getAptId(apt), apt);
      }
      setAppointments(Array.from(uniqueMap.values()));
    } catch (requestError) {
      setAppointments([]);
      setFormError(requestError?.message || "Could not load appointments for payment.");
    } finally {
      setAptLoading(false);
    }
  };

  const handleAppointmentChange = (aptId) => {
    const found = appointments.find((a) => String(getAptId(a)) === String(aptId));
    const suggestedPrice = found?.service?.price ?? found?.price ?? "";
    setForm((prev) => ({
      ...prev,
      appointment_id: aptId,
      amount: suggestedPrice !== "" ? String(suggestedPrice) : prev.amount,
    }));
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    if (!canRecordPayment) return;

    const numericAmount = Number(form.amount);
    if (!form.appointment_id) {
      setFormError("Please select an appointment.");
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError("Amount must be greater than 0.");
      return;
    }

    try {
      setSubmitting(true);
      setFormError("");

      await recordAppointmentPayment(form.appointment_id, {
        amount: Number(numericAmount.toFixed(2)),
        payment_method: form.payment_method,
        note: form.note.trim() || undefined,
      });

      setModalOpen(false);
      await fetchPayments();
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      const firstValidation = apiErrors
        ? Object.values(apiErrors).flat()[0]
        : null;
      setFormError(
        firstValidation ||
          err?.response?.data?.message ||
          err?.message ||
          "Failed to record payment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
            Payment
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Cash, card, and QR transactions ({meta.total})
          </p>
        </div>

        {canRecordPayment && (
          <button
            type="button"
            onClick={openRecordModal}
            className="w-full sm:w-auto cursor-pointer rounded-xl bg-[#855A33] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#704927]"
          >
            + Record payment
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          value={methodFilter}
          onChange={(e) => {
            setPage(1);
            setMethodFilter(e.target.value);
          }}
          className="rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700"
        >
          <option value="">All methods</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="qr">QR</option>
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setPage(1);
            setFromDate(e.target.value);
          }}
          className="rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => {
            setPage(1);
            setToDate(e.target.value);
          }}
          className="rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700"
        />

        {(methodFilter || fromDate || toDate) && (
          <button
            type="button"
            onClick={() => {
              setPage(1);
              setMethodFilter("");
              setFromDate("");
              setToDate("");
            }}
            className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs sm:text-sm text-stone-600 hover:bg-gray-50"
          >
            Reset
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
        {summaryCards.map((item) => (
          <div
            key={item.key}
            className="rounded-2xl border border-gray-300 bg-white px-5 sm:px-6 py-4"
          >
            <p className="text-xs sm:text-sm font-medium text-stone-500">
              {item.name}
            </p>
            <p className="mt-1 text-2xl sm:text-3xl font-semibold text-stone-900">
              ${item.amount}
            </p>
          </div>
        ))}
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchPayments}
            className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-medium hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Responsive Table */}
      <div className="w-full overflow-x-auto rounded-xl border border-gray-300 bg-white">
        <table className="w-full min-w-[850px] text-left text-sm text-gray-700">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-200/80 text-xs font-semibold uppercase tracking-wider text-gray-600">
              <th className="px-5 py-4">Payment ID</th>
              <th className="px-5 py-4">Appointment</th>
              <th className="px-5 py-4">Method</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4 text-right">Amount</th>
              <th className="px-5 py-4 text-center">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-stone-500">
                  Loading payments...
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-stone-400">
                  No payments found.
                </td>
              </tr>
            ) : (
              payments.map((item, index) => {
                const pid = getPaymentId(item, index);
                const statusText = item.payment_status ?? item.status ?? "paid";
                const dateText = item.payment_date
                  ? String(item.payment_date).slice(0, 16).replace("T", " ")
                  : "—";

                return (
                  <tr key={pid} className="bg-white transition-colors hover:bg-stone-50">
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-700">
                      PAY-{pid}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                      #{item.appointment_id ?? "—"}
                      {item.note ? (
                        <span className="ml-2 text-xs font-normal text-stone-400">
                          ({item.note})
                        </span>
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {formatMethodLabel(item.payment_method)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                      {dateText}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-gray-900">
                      ${Number(item.amount ?? 0).toFixed(2)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-center">
                      <span
                        className={`inline-block rounded-2xl px-3 py-1 text-xs font-medium capitalize ${getStatusBadge(
                          statusText
                        )}`}
                      >
                        {statusText}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {meta.last_page > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 px-5 py-3 text-sm">
            <span className="text-stone-500">
              Page {meta.current_page} of {meta.last_page}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={meta.current_page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-50"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={meta.current_page >= meta.last_page}
                onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
                className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Record Payment Modal */}
      {modalOpen && canRecordPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleRecordPayment}
            className="w-full max-w-md space-y-3.5 rounded-2xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              Record Payment
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-medium text-stone-600">
                Appointment (in_service / completed)
              </label>
              <select
                required
                disabled={aptLoading}
                value={form.appointment_id}
                onChange={(e) => handleAppointmentChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="">
                  {aptLoading ? "Loading appointments..." : "Select appointment..."}
                </option>
                {appointments.map((apt) => {
                  const id = getAptId(apt);
                  const serviceName = apt?.service?.service_name ?? "Service";
                  const price = apt?.service?.price ?? "";
                  return (
                    <option key={id} value={id}>
                      #{id} — {serviceName} ({apt.appointment_date} {apt.start_time})
                      {price !== "" ? ` — $${price}` : ""}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Amount (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Method
                </label>
                <select
                  value={form.payment_method}
                  onChange={(e) =>
                    setForm({ ...form, payment_method: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="cash">cash</option>
                  <option value="card">card</option>
                  <option value="qr">qr</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-stone-600">
                Note (optional)
              </label>
              <input
                type="text"
                placeholder="Paid at counter"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#855A33] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save Payment"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Payment;
