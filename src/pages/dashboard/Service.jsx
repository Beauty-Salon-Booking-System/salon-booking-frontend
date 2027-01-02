import { useEffect, useState, useCallback, useMemo } from "react";
import {
  getServices,
  createService,
  updateService,
  deleteService,
} from "../../services/serviceApi";
import { useAuth } from "../../context/AuthContext";
import { getApiList, getApiMeta } from "../../services/api";

const EMPTY_FORM = {
  service_name: "",
  description: "",
  duration: 60,
  price: "",
  is_active: true,
  image: null,
};

function Services() {
  const { canManageServices, isCustomer, role } = useAuth();

  const [services, setServices] = useState([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    per_page: 15,
    last_page: 1,
    total: 0,
  });
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const imagePreviewUrl = useMemo(() => {
    if (form.image) {
      return URL.createObjectURL(form.image);
    }
    return editingService?.image_url ?? "";
  }, [form.image, editingService]);

  useEffect(() => {
    if (!form.image || !imagePreviewUrl) return;
    return () => URL.revokeObjectURL(imagePreviewUrl);
  }, [form.image, imagePreviewUrl]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setSearch(searchInput.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const payload = await getServices({
        page,
        per_page: 15,
        ...(isCustomer ? { is_active: true } : {}),
        ...(search ? { search } : {}),
      });

      const list = getApiList(payload, ["services"]);
      const responseMeta = getApiMeta(payload);

      setServices(list);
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
          "Failed to fetch services."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, isCustomer]);

  useEffect(() => {
    const request = setTimeout(() => { fetchServices(); }, 0);
    return () => clearTimeout(request);
  }, [fetchServices, refreshKey]);

  const openCreateModal = () => {
    if (!canManageServices) return;
    setEditingService(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (service) => {
    if (!canManageServices) return;
    setEditingService(service);
    setForm({
      service_name: service.service_name ?? service.name ?? "",
      description: service.description ?? "",
      duration: service.duration ?? service.duration_minutes ?? 60,
      price: service.price ?? "",
      is_active: Boolean(service.is_active ?? true),
      image: null,
    });
    setFormError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canManageServices) return;

    const numericDuration = Number(form.duration);
    const numericPrice = Number(form.price);

    if (!Number.isFinite(numericDuration) || numericDuration < 5) {
      setFormError("Duration must be at least 5 minutes.");
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setFormError("Price must be a valid number (0 or higher).");
      return;
    }

    try {
      setSubmitting(true);
      setFormError("");

      const fd = new FormData();
      fd.append("service_name", form.service_name.trim());
      fd.append("description", form.description ?? "");
      fd.append("duration", String(Math.round(numericDuration)));
      fd.append("price", numericPrice.toFixed(2));
      fd.append("is_active", form.is_active ? "1" : "0");
      if (form.image) {
        fd.append("image", form.image);
      }

      const isCreate = !editingService;

      if (editingService) {
        const id = editingService.service_id ?? editingService.id;
        await updateService(id, fd);
      } else {
        await createService(fd);
      }

      setModalOpen(false);
      setForm(EMPTY_FORM);

      if (isCreate) {
        setSearchInput("");
        setSearch("");
        setPage(1);
        setRefreshKey((key) => key + 1);
      } else {
        await fetchServices();
      }
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      const firstValidation = apiErrors
        ? Object.values(apiErrors).flat()[0]
        : null;
      setFormError(
        firstValidation ||
          err?.response?.data?.message ||
          err?.message ||
          "Failed to save service."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeactivate = async (service) => {
    if (!canManageServices) return;
    const id = service.service_id ?? service.id;
    if (!id) return;

    try {
      setError("");
      await deleteService(id);
      await fetchServices();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to deactivate service."
      );
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
            Services
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Manage your salon services ({meta.total})
            {role ? ` • Role: ${role}` : ""}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search service..."
            className="rounded-[10px] border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm outline-none focus:border-[#855A33]"
          />

          {canManageServices && (
            <button
              type="button"
              onClick={openCreateModal}
              className="w-full sm:w-auto rounded-[10px] bg-[#855A33] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition hover:bg-[#704927]"
            >
              + Add Service
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="rounded-[12px] border border-gray-200 bg-white p-6 text-center text-xs sm:text-sm text-stone-500">
          Loading services...
        </div>
      )}

      {error && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-[12px] border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchServices}
            className="w-fit rounded-lg border border-rose-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-rose-700 transition hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && (
        <div className="w-full overflow-hidden rounded-[12px] border border-gray-200 bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm text-stone-700">
              <thead>
                <tr className="border-b border-gray-200 bg-[#F5EDE5]/60 text-xs font-semibold uppercase tracking-wider text-stone-600">
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Image</th>
                  <th className="px-5 py-4">Service Name</th>
                  <th className="px-5 py-4">Duration</th>
                  <th className="px-5 py-4 text-right">Price</th>
                  <th className="px-5 py-4 text-center">Status</th>
                  {canManageServices && (
                    <th className="px-5 py-4 text-center">Actions</th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {services.length > 0 ? (
                  services.map((service, index) => {
                    const rowId = service.service_id ?? service.id ?? index;
                    const active = Boolean(service.is_active ?? true);

                    return (
                      <tr
                        key={rowId}
                        className="transition-colors hover:bg-[#FAF7F5]"
                      >
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-stone-500">
                          {(meta.current_page - 1) * meta.per_page + index + 1}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          {service.image_url ? (
                            <img
                              src={service.image_url}
                              alt={service.service_name ?? "Service"}
                              className="h-10 w-10 rounded-lg object-cover border border-gray-200"
                            />
                          ) : (
                            <span className="text-xs text-stone-400">
                              No image
                            </span>
                          )}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-stone-900">
                          {service.service_name ?? service.name ?? "N/A"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-stone-600">
                          {service.duration ?? service.duration_minutes ?? "N/A"}{" "}
                          min
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-stone-900">
                          ${Number(service.price ?? 0).toFixed(2)}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-center">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              active
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {active ? "Active" : "Inactive"}
                          </span>
                        </td>

                        {canManageServices && (
                          <td className="whitespace-nowrap px-5 py-4 text-center">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditModal(service)}
                                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-[#855A33] transition hover:bg-[#F5EDE5]"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeactivate(service)}
                                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs sm:text-sm font-medium text-rose-700 transition hover:bg-rose-100"
                              >
                                Deactivate
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={canManageServices ? 7 : 6}
                      className="px-5 py-10 text-center text-xs sm:text-sm text-stone-500"
                    >
                      <div className="flex flex-col items-center gap-3">
                        <span>No services found.</span>
                        {canManageServices && (
                          <button
                            type="button"
                            onClick={openCreateModal}
                            className="rounded-[10px] bg-[#855A33] px-4 py-2 text-xs sm:text-sm font-medium text-white transition hover:bg-[#704927]"
                          >
                            + Add Service
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {meta.last_page > 1 && (
            <div className="flex items-center justify-between border-t border-gray-200 px-5 py-3 text-xs sm:text-sm">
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
                  onClick={() =>
                    setPage((p) => Math.min(meta.last_page, p + 1))
                  }
                  className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && canManageServices && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-stone-900">
              {editingService ? "Edit Service" : "Add Service"}
            </h2>

            {formError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {formError}
              </div>
            )}

            <input
              type="text"
              required
              placeholder="Service name"
              value={form.service_name}
              onChange={(e) =>
                setForm({ ...form, service_name: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <textarea
              rows={2}
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                min={5}
                max={480}
                required
                placeholder="Duration (min)"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                type="number"
                step="0.01"
                min={0}
                required
                placeholder="Price (USD)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setForm({ ...form, image: e.target.files?.[0] ?? null })
                }
                className="w-full text-xs text-stone-600"
              />
              {imagePreviewUrl && (
                <img
                  src={imagePreviewUrl}
                  alt="Preview"
                  className="h-20 w-20 rounded-lg border border-gray-200 object-cover"
                />
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm({ ...form, is_active: e.target.checked })
                }
              />
              Active service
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
                className="rounded-lg bg-[#855A33] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Services;
