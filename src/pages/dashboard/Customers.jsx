import { useEffect, useState, useCallback } from "react";
import {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../services/customerApi";
import { useAuth } from "../../context/AuthContext";
import { getApiList, getApiMeta } from "../../services/api";

const EMPTY_FORM = {
  full_name: "",
  phone: "",
  email: "",
  address: "",
};

function getCustomerId(customer) {
  return customer?.customer_id ?? customer?.id;
}

function getVisitsCount(customer) {
  if (Array.isArray(customer?.appointments)) {
    return customer.appointments.length;
  }
  return Number(customer?.visits_count ?? customer?.visits ?? 0);
}

function getLastVisit(customer) {
  if (customer?.last_visit) return customer.last_visit;
  if (Array.isArray(customer?.appointments) && customer.appointments.length > 0) {
    return customer.appointments[0]?.appointment_date ?? "—";
  }
  return "—";
}

function Customers() {
  const { isAdmin, isReceptionist, isCustomer, user } = useAuth();
  const currentCustomerId = user?.customer_id;
  const canManageCustomers = isAdmin || isReceptionist;

  const [customers, setCustomers] = useState([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    per_page: 15,
    last_page: 1,
    total: 0,
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [detailCustomer, setDetailCustomer] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setSearch(searchInput.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (canManageCustomers) {
        const payload = await getCustomers({
          page,
          per_page: 15,
          ...(search ? { search } : {}),
        });

        const list = getApiList(payload, ["customers"]);
        const responseMeta = getApiMeta(payload);

        setCustomers(list);
        setMeta({
          current_page: responseMeta.current_page ?? page,
          per_page: responseMeta.per_page ?? 15,
          last_page: responseMeta.last_page ?? 1,
          total: responseMeta.total ?? list.length,
        });
      } else if (isCustomer && currentCustomerId) {
        const detail = await getCustomerById(currentCustomerId);
        const profile = detail?.data ?? detail;
        const list = profile ? [profile] : [];
        setCustomers(list);
        setMeta({ current_page: 1, per_page: 15, last_page: 1, total: list.length });
      } else {
        setCustomers([]);
        setMeta({ current_page: 1, per_page: 15, last_page: 1, total: 0 });
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to fetch customers."
      );
    } finally {
      setLoading(false);
    }
  }, [canManageCustomers, isCustomer, currentCustomerId, page, search]);

  useEffect(() => {
    const request = setTimeout(() => { fetchCustomers(); }, 0);
    return () => clearTimeout(request);
  }, [fetchCustomers]);

  const openCreateModal = () => {
    if (!canManageCustomers) return;
    setEditingCustomer(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (customer) => {
    setEditingCustomer(customer);
    setForm({
      full_name: customer.full_name ?? customer.name ?? "",
      phone: customer.phone ?? "",
      email: customer.email ?? "",
      address: customer.address ?? "",
    });
    setFormError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setFormError("");

      const payload = {
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        address: form.address.trim() || undefined,
      };

      const id = getCustomerId(editingCustomer);
      if (editingCustomer && id) {
        await updateCustomer(id, payload);
      } else {
        await createCustomer(payload);
      }

      setModalOpen(false);
      setForm(EMPTY_FORM);
      await fetchCustomers();
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      const firstValidation = apiErrors
        ? Object.values(apiErrors).flat()[0]
        : null;
      setFormError(
        firstValidation ||
          err?.response?.data?.message ||
          err?.message ||
          "Failed to save customer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (customer) => {
    if (!isAdmin) return;
    const id = getCustomerId(customer);
    if (!id) return;

    try {
      setError("");
      await deleteCustomer(id);
      await fetchCustomers();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Cannot delete customer with existing appointments."
      );
    }
  };

  const handleOpenHistory = async (customer) => {
    const id = getCustomerId(customer);
    if (!id) return;

    try {
      setDetailLoading(true);
      setError("");
      const payload = await getCustomerById(id);
      setDetailCustomer(payload?.data ?? payload);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load customer history."
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const getAccountBadge = (customer) => {
    if (customer.user_id) {
      return { label: "Registered", style: "bg-[#f5eae6] text-[#734b28]" };
    }
    return { label: "Walk-in", style: "bg-stone-100 text-stone-600" };
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {meta.total} client profiles and visit history
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {canManageCustomers && (
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name or phone..."
              className="rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#734b28]"
            />
          )}

          {canManageCustomers && (
            <button
              type="button"
              onClick={openCreateModal}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#734b28] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#5d3c20]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
              Add customer
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchCustomers}
            className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* 2. CUSTOMERS TABLE CARD */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-medium text-stone-500">
                <th className="px-6 py-3.5 font-medium">Customer</th>
                <th className="px-6 py-3.5 font-medium">Phone</th>
                <th className="px-6 py-3.5 font-medium">Email</th>
                <th className="px-6 py-3.5 font-medium">Type</th>
                <th className="px-6 py-3.5 font-medium">Visits</th>
                <th className="px-6 py-3.5 font-medium">Last Visit</th>
                <th className="px-6 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-200/70 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-stone-500">
                    Loading customers...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6">
                    <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/50 p-6 text-center">
                      <p className="text-sm text-stone-400">
                        No customers found.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                customers.map((customer, index) => {
                  const id = getCustomerId(customer) ?? index;
                  const badge = getAccountBadge(customer);
                  return (
                    <tr
                      key={id}
                      className="transition-colors hover:bg-stone-50/80"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-stone-900">
                          {customer.full_name ?? customer.name ?? "—"}
                        </div>
                        {customer.address && (
                          <div className="text-xs text-stone-400">
                            {customer.address}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-stone-700">
                        {customer.phone ?? "—"}
                      </td>
                      <td className="px-6 py-4 text-stone-500">
                        {customer.email ?? "—"}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${badge.style}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-stone-700">
                        {getVisitsCount(customer)}
                      </td>
                      <td className="px-6 py-4 text-stone-500">
                        {getLastVisit(customer)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={detailLoading}
                            onClick={() => handleOpenHistory(customer)}
                            className="rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                          >
                            History
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(customer)}
                            className="rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-[#734b28] hover:bg-[#f5eae6]"
                          >
                            Edit
                          </button>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDelete(customer)}
                              className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
                            >
                              Delete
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

        {meta.last_page > 1 && (
          <div className="flex items-center justify-between border-t border-stone-200 px-6 py-3 text-sm">
            <span className="text-stone-500">
              Page {meta.current_page} of {meta.last_page}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={meta.current_page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-stone-300 px-3 py-1.5 disabled:opacity-50"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={meta.current_page >= meta.last_page}
                onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
                className="rounded-lg border border-stone-300 px-3 py-1.5 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-3.5 rounded-2xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              {editingCustomer ? "Edit Customer" : "Add Walk-in Customer"}
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            <input
              type="text"
              required
              placeholder="Full name"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
            <input
              type="email"
              placeholder="Email (optional)"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Address (optional)"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#734b28] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* History Modal */}
      {detailCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-stone-900">
                  {detailCustomer.full_name ?? detailCustomer.name}
                </h2>
                <p className="text-xs text-stone-500">
                  {detailCustomer.phone} {detailCustomer.email ? `• ${detailCustomer.email}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailCustomer(null)}
                className="rounded-lg border border-stone-200 px-2.5 py-1 text-xs text-stone-600"
              >
                Close
              </button>
            </div>

            <div className="max-h-64 overflow-y-auto rounded-xl border border-stone-200">
              {Array.isArray(detailCustomer.appointments) &&
              detailCustomer.appointments.length > 0 ? (
                <ul className="divide-y divide-stone-100 text-xs">
                  {detailCustomer.appointments.map((apt) => (
                    <li
                      key={apt.appointment_id ?? apt.id}
                      className="flex items-center justify-between px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-stone-900">
                          {apt.service_name ?? "Service"} — {apt.stylist_name ?? "Stylist"}
                        </p>
                        <p className="text-stone-500">
                          {apt.appointment_date} • {apt.start_time}–{apt.end_time}
                        </p>
                      </div>
                      <span className="rounded-full bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
                        {apt.status}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="p-5 text-center text-xs text-stone-400">
                  No appointment history.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
