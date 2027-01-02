import { useEffect, useState, useCallback } from "react";
import {
  getStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff,
  updateStaffWorkingHours,
} from "../../services/Staffapi";
import { useAuth } from "../../context/AuthContext";
import { getApiList, getApiMeta } from "../../services/api";

const UserPlusIcon = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M19 8v6M22 11h-6" />
  </svg>
);

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const DEFAULT_HOURS = DAYS.map((_, day_of_week) => ({
  day_of_week,
  start_time: day_of_week === 0 ? "00:00" : "09:00",
  end_time: day_of_week === 0 ? "00:00" : "17:00",
  is_day_off: day_of_week === 0,
}));

const EMPTY_FORM = {
  full_name: "",
  email: "",
  phone: "",
  password: "",
  skills: "",
  bio: "",
  is_active: true,
};

function StaffCard({ member, isAdmin, onEdit, onDeactivate, onOpenHours }) {
  const name = member.full_name ?? member.name ?? "Unnamed Stylist";
  const skills = member.skills ?? member.specialty ?? "Stylist";
  const isActive = Boolean(member.is_active ?? true);

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white px-5 pt-6 pb-4 shadow-sm">
      <div className="text-center">
        <h3 className="text-[17px] font-medium text-neutral-900">{name}</h3>
        <p className="mt-0.5 text-sm text-neutral-600 line-clamp-1">{skills}</p>
        {member.bio && (
          <p className="mt-2 text-xs text-neutral-500 line-clamp-2">
            {member.bio}
          </p>
        )}
      </div>

      <div className="mt-5 border-t border-gray-200 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-600">
            {member.phone || member.email || "Stylist"}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
              isActive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-stone-100 text-stone-600"
            }`}
          >
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>

        {isAdmin && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onEdit(member)}
              className="flex-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-[#8B5A2B] hover:bg-[#F5EDE5]"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onOpenHours(member)}
              className="flex-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Hours
            </button>
            {isActive && (
              <button
                type="button"
                onClick={() => onDeactivate(member)}
                className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
              >
                Off
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function StaffPage() {
  const { isAdmin, isReceptionist } = useAuth();
  const canCreateStaff = isAdmin || isReceptionist;

  const [staff, setStaff] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [hoursModalMember, setHoursModalMember] = useState(null);
  const [hoursForm, setHoursForm] = useState(DEFAULT_HOURS);

  const fetchStaff = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const payload = await getStaff({ page, per_page: 15 });
      const list = getApiList(payload, ["stylists", "staff"]);
      const responseMeta = getApiMeta(payload);

      setStaff(list);
      setMeta({
        current_page: responseMeta.current_page ?? page,
        last_page: responseMeta.last_page ?? 1,
        total: responseMeta.total ?? list.length,
      });
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Failed to fetch staff."
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    const request = setTimeout(() => { fetchStaff(); }, 0);
    return () => clearTimeout(request);
  }, [fetchStaff]);

  const openCreateModal = () => {
    setEditingMember(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (member) => {
    setEditingMember(member);
    setForm({
      full_name: member.full_name ?? member.name ?? "",
      email: member.email ?? "",
      phone: member.phone ?? "",
      password: "",
      skills: member.skills ?? "",
      bio: member.bio ?? "",
      is_active: Boolean(member.is_active ?? true),
    });
    setFormError("");
    setModalOpen(true);
  };

  const handleSaveStaff = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setFormError("");

      const id = editingMember?.stylist_id ?? editingMember?.id;

      if (editingMember && id) {
        await updateStaff(id, {
          skills: form.skills.trim(),
          bio: form.bio.trim(),
          is_active: form.is_active,
        });
      } else {
        await createStaff({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          password: form.password,
          skills: form.skills.trim(),
          bio: form.bio.trim(),
          is_active: form.is_active,
        });
      }

      setModalOpen(false);
      await fetchStaff();
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      const firstValidation = apiErrors
        ? Object.values(apiErrors).flat()[0]
        : null;
      setFormError(
        firstValidation ||
          err?.response?.data?.message ||
          err?.message ||
          "Failed to save stylist."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeactivate = async (member) => {
    const id = member.stylist_id ?? member.id;
    if (!id) return;
    try {
      setError("");
      await deleteStaff(id);
      await fetchStaff();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to deactivate stylist."
      );
    }
  };

  const openHoursModal = async (member) => {
    const id = member.stylist_id ?? member.id;
    setHoursModalMember(member);
    setFormError("");

    try {
      const detail = await getStaffById(id);
      const existing = detail?.working_hours ?? detail?.data?.working_hours;
      if (Array.isArray(existing) && existing.length > 0) {
        const merged = DEFAULT_HOURS.map((def) => {
          const found = existing.find((h) => h.day_of_week === def.day_of_week);
          return found
            ? {
                day_of_week: def.day_of_week,
                start_time: (found.start_time ?? "09:00").slice(0, 5),
                end_time: (found.end_time ?? "17:00").slice(0, 5),
                is_day_off: Boolean(found.is_day_off),
              }
            : def;
        });
        setHoursForm(merged);
      } else {
        setHoursForm(DEFAULT_HOURS);
      }
    } catch {
      setHoursForm(DEFAULT_HOURS);
    }
  };

  const handleSaveHours = async (e) => {
    e.preventDefault();
    const id = hoursModalMember?.stylist_id ?? hoursModalMember?.id;
    if (!id) return;

    try {
      setSubmitting(true);
      setFormError("");
      await updateStaffWorkingHours(id, hoursForm);
      setHoursModalMember(null);
    } catch (err) {
      setFormError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to update working hours."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] px-5 py-6 font-sans text-neutral-900">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Staff
          </h1>
          <p className="mt-1 text-sm text-neutral-700">
            {loading
              ? "Loading stylists..."
              : `${meta.total} stylists in salon`}
          </p>
        </div>

        {canCreateStaff && (
          <button
            type="button"
            onClick={openCreateModal}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#8B5A2B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#774a22]"
          >
            <UserPlusIcon />
            Add staff member
          </button>
        )}
      </header>

      {loading && (
        <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-6 text-center text-sm text-neutral-600">
          Loading stylists...
        </div>
      )}

      {error && (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchStaff}
            className="w-fit rounded-lg border border-rose-300 bg-white px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {staff.length > 0 ? (
            staff.map((member, index) => (
              <StaffCard
                key={member.stylist_id ?? member.id ?? index}
                member={member}
                isAdmin={isAdmin}
                onEdit={openEditModal}
                onDeactivate={handleDeactivate}
                onOpenHours={openHoursModal}
              />
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-gray-200 bg-white p-6 text-center text-sm text-neutral-600">
              No stylists found.
            </div>
          )}
        </section>
      )}

      {meta.last_page > 1 && (
        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-neutral-600">
            Page {meta.current_page} of {meta.last_page}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={meta.current_page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 disabled:opacity-50"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={meta.current_page >= meta.last_page}
              onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Create / Edit Stylist Modal */}
      {modalOpen && canCreateStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSaveStaff}
            className="w-full max-w-md space-y-3.5 rounded-2xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              {editingMember ? "Edit Stylist" : "Add Stylist"}
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            {!editingMember && (
              <>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({ ...form, full_name: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <input
                  type="password"
                  required
                  minLength={8}
                  placeholder="Password (min 8 chars)"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </>
            )}

            <input
              type="text"
              placeholder="Skills (e.g. Haircut, Coloring)"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <textarea
              rows={2}
              placeholder="Bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm({ ...form, is_active: e.target.checked })
                }
              />
              Active stylist
            </label>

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
                className="rounded-lg bg-[#8B5A2B] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Working Hours Modal */}
      {hoursModalMember && isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSaveHours}
            className="w-full max-w-lg space-y-3 rounded-2xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              Working Hours —{" "}
              {hoursModalMember.full_name ?? hoursModalMember.name}
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            <div className="max-h-72 space-y-2 overflow-y-auto pr-1 text-xs">
              {hoursForm.map((h, i) => (
                <div
                  key={h.day_of_week}
                  className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2"
                >
                  <span className="w-24 font-medium">{DAYS[h.day_of_week]}</span>
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={h.is_day_off}
                      onChange={(e) => {
                        const next = [...hoursForm];
                        next[i] = { ...next[i], is_day_off: e.target.checked };
                        setHoursForm(next);
                      }}
                    />
                    Day off
                  </label>
                  <input
                    type="time"
                    disabled={h.is_day_off}
                    value={h.start_time}
                    onChange={(e) => {
                      const next = [...hoursForm];
                      next[i] = { ...next[i], start_time: e.target.value };
                      setHoursForm(next);
                    }}
                    className="rounded border border-gray-300 px-2 py-1 disabled:opacity-40"
                  />
                  <input
                    type="time"
                    disabled={h.is_day_off}
                    value={h.end_time}
                    onChange={(e) => {
                      const next = [...hoursForm];
                      next[i] = { ...next[i], end_time: e.target.value };
                      setHoursForm(next);
                    }}
                    className="rounded border border-gray-300 px-2 py-1 disabled:opacity-40"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setHoursModalMember(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#8B5A2B] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save Hours"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
