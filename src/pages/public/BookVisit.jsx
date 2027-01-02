import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiCheck,
  FiArrowRight,
  FiArrowLeft,
  FiArrowUpRight,
  FiX,
  FiCalendar,
  FiClock,
  FiUser,
  FiRefreshCw,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { getCustomers } from "../../services/customerApi";
import { toLocalDateISO } from "../../utils/date";
import {
  fetchBookingServices,
  fetchBookingStylists,
  fetchBookingSlots,
  submitBookingAppointment,
} from "../../services/bookvisit";

const CATEGORIES = ["All services", "Hair", "Skin & facial", "Nails", "Wellness"];
const TAX_RATE = 0.05;

function normalizeService(item, idx) {
  const rawId = item.service_id ?? item.id;
  const parsedId = rawId != null ? Number(rawId) : NaN;
  const validId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  return {
    id: validId ?? `svc-${idx}`,
    apiId: validId,
    title: item.service_name ?? item.title ?? item.name ?? "Service",
    description: item.description ?? "",
    category: item.category ?? "Hair",
    duration: Number(item.duration ?? item.duration_minutes ?? 60),
    price: Number(item.price ?? 0),
    image: item.image_url ?? item.image ?? null,
  };
}

function normalizeStylist(item, idx) {
  const rawId = item.stylist_id ?? item.id ?? item.user_id;
  const parsedId = rawId != null ? Number(rawId) : NaN;
  const validId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;
  const rawActive = item.is_active ?? item.active ?? item.status;
  const isActive = rawActive == null
    ? true
    : rawActive === true || rawActive === 1 || rawActive === "1" || String(rawActive).toLowerCase() === "active";

  return {
    id: validId ?? `sty-${idx}`,
    apiId: validId,
    name: item.full_name ?? item.name ?? item.user?.full_name ?? item.user?.name ?? `Stylist #${idx + 1}`,
    skills: item.skills ?? item.specialty ?? item.user?.specialty ?? "Specialist",
    isActive,
  };
}

function formatTime(value) {
  const match = String(value ?? "").match(/^(\d{1,2}):(\d{2})/);
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : "";
}

function StylistTimeStepInline({
  stylists,
  loadingCatalog,
  selectedStylistId,
  onSelectStylist,
  selectedDate,
  onSelectDate,
  selectedTime,
  onSelectTime,
  slots,
  slotsLoading,
  slotsError,
  onRetrySlots,
  onBack,
  onNext,
  isAuthenticated,
}) {
  return (
    <div className="space-y-6 rounded-2xl border border-[#EDE7DF] bg-white p-6 shadow-xs">
      <div>
        <h2 className="font-serif text-2xl text-[#232028] font-normal">
          Choose your specialist &amp; time
        </h2>
        <p className="mt-1 text-xs text-[#8C837A]">
          Live stylists and available slots loaded from the server.
        </p>
      </div>

      {/* Stylists from server */}
      <div>
        <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#232028]">
          <FiUser className="h-3.5 w-3.5" />
          <span>Specialist</span>
        </label>

        {loadingCatalog ? (
          <p className="text-xs text-[#8C837A]">Loading stylists...</p>
        ) : stylists.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E5DDD3] bg-[#FAF7F2] p-4 text-xs text-[#7A7068]">
            No active stylists found on the server yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {stylists.map((st) => {
              const active = String(selectedStylistId) === String(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onSelectStylist(st.id)}
                  className={`cursor-pointer rounded-xl border p-3.5 text-left transition ${
                    active
                      ? "border-[#232028] bg-[#FAF7F2] ring-1 ring-[#232028]"
                      : "border-[#EDE7DF] bg-white hover:border-[#D6CEC3]"
                  }`}
                >
                  <div className="text-sm font-semibold text-[#232028]">
                    {st.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#8C837A] line-clamp-1">
                    {st.skills}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Date & Server Slots */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#232028]">
            <FiCalendar className="h-3.5 w-3.5" />
            <span>Date</span>
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onSelectDate(e.target.value)}
            className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2.5 text-sm text-[#232028] outline-none focus:border-[#232028]"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#232028]">
            <FiClock className="h-3.5 w-3.5" />
            <span>Available slots {slotsLoading ? "(checking...)" : ""}</span>
          </label>

          {slotsLoading ? (
            <p className="text-xs text-[#8C837A]">Checking server availability...</p>
          ) : slots.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {slots.map((slot) => {
                const value = formatTime(slot?.start_time ?? slot?.time ?? slot);
                const active = selectedTime === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => onSelectTime(value)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-[#232028] bg-[#232028] text-white"
                        : "border-[#E5DDD3] bg-white text-[#5A524C] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          ) : (
            <div>
              <p className={`text-xs ${slotsError ? "text-rose-700" : "text-[#8C837A]"}`}>
                {slotsError || "No available times for this service, specialist, and date."}
              </p>
              {slotsError?.includes("Stylist does not offer the selected service") && (
                <p className="mt-1 text-xs text-[#8C837A]">
                  Choose another specialist to check who can perform this service.
                </p>
              )}
              {slotsError && <button type="button" onClick={onRetrySlots} className="mt-2 text-xs font-medium text-[#232028] underline">Retry availability</button>}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#EDE7DF] pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E5DDD3] px-4 py-2.5 text-xs font-medium text-[#232028] hover:bg-[#FAF7F2]"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          <span>Back to services</span>
        </button>

        <button
          type="button"
          disabled={!selectedStylistId || !selectedDate || !selectedTime || slotsLoading || slots.length === 0}
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#232028] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-50"
        >
          <span>
            {isAuthenticated ? "Review & confirm" : "Login to continue"}
          </span>
          <FiArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function ReviewConfirmStepInline({
  selectedServices,
  selectedStylist,
  selectedDate,
  selectedTime,
  totalDuration,
  subtotal,
  taxAmount,
  totalPrice,
  customerName,
  onChangeName,
  customerEmail,
  onChangeEmail,
  notes,
  onChangeNotes,
  submitting,
  submitError,
  customers,
  customersLoading,
  customerId,
  onChangeCustomerId,
  canChooseCustomer,
  customerLoadError,
  onBack,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
    >
      <div className="lg:col-span-7 space-y-4 rounded-2xl border border-[#EDE7DF] bg-white p-6 shadow-xs">
        <h2 className="font-serif text-2xl text-[#232028] font-normal">
          Your details
        </h2>

        {submitError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
            {submitError}
          </div>
        )}

        {canChooseCustomer && (
          <div>
            <label className="mb-1 block text-xs font-medium text-[#5A524C]">Customer</label>
            <select
              required
              value={customerId}
              onChange={(event) => onChangeCustomerId(event.target.value)}
              disabled={customersLoading}
              className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#232028] disabled:opacity-60"
            >
              <option value="">{customersLoading ? "Loading customers..." : "Select a customer"}</option>
              {customers.map((customer) => {
                const id = customer.customer_id ?? customer.id;
                return id ? <option key={id} value={id}>{customer.full_name ?? customer.name ?? `Customer #${id}`}</option> : null;
              })}
            </select>
            {customerLoadError && <p className="mt-1 text-xs text-rose-700">{customerLoadError}</p>}
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-[#5A524C]">
            Full name
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => onChangeName(e.target.value)}
            className="w-full rounded-xl border border-[#E5DDD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#232028]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#5A524C]">
            Email (optional)
          </label>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => onChangeEmail(e.target.value)}
            className="w-full rounded-xl border border-[#E5DDD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#232028]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#5A524C]">
            Notes for your stylist
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder="Any preferences or allergies..."
            className="w-full rounded-xl border border-[#E5DDD3] px-3.5 py-2.5 text-sm outline-none focus:border-[#232028]"
          />
        </div>

        <div className="flex items-center justify-between border-t border-[#EDE7DF] pt-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E5DDD3] px-4 py-2.5 text-xs font-medium text-[#232028] hover:bg-[#FAF7F2]"
          >
            <FiArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#232028] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-60"
          >
            <span>{submitting ? "Confirming..." : "Confirm booking"}</span>
            <FiCheck className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <aside className="lg:col-span-5 space-y-4 rounded-2xl border border-[#EDE7DF] bg-white p-6 shadow-xs">
        <h3 className="font-serif text-xl text-[#232028] font-normal">
          Appointment summary
        </h3>
        <p className="text-xs text-[#8C837A]">
          {selectedStylist?.name} &middot; {selectedDate} at {selectedTime} &middot;{" "}
          {totalDuration} min
        </p>

        <div className="divide-y divide-[#EDE7DF] border-y border-[#EDE7DF] py-2 text-xs">
          {selectedServices.map((s) => (
            <div key={s.id} className="flex justify-between py-2">
              <span>{s.title}</span>
              <span className="font-medium text-[#232028]">
                ${Number(s.price).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between text-[#8C837A]">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[#8C837A]">
            <span>Tax (5%)</span>
            <span>${taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-[#EDE7DF] pt-2 text-sm font-semibold text-[#232028]">
            <span>Total (Pay at salon)</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </aside>
    </form>
  );
}

export default function BookVisit({ onNextStep }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, isReceptionist } = useAuth();
  const canChooseCustomer = isAdmin || isReceptionist;

  const [servicesList, setServicesList] = useState([]);
  const [stylistsList, setStylistsList] = useState([]);
  const allActiveStylists = useRef([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [stylistsLoading, setStylistsLoading] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [customers, setCustomers] = useState([]);
  const [customersLoading, setCustomersLoading] = useState(false);
  const [customerId, setCustomerId] = useState("");
  const [customerLoadError, setCustomerLoadError] = useState("");

  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState("");
  const [slotsRequestKey, setSlotsRequestKey] = useState(0);

  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All services");

  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [selectedStylistId, setSelectedStylistId] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    () => toLocalDateISO()
  );
  const [selectedTime, setSelectedTime] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [confirmedBookings, setConfirmedBookings] = useState([]);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (!user) return;
    const updateProfile = setTimeout(() => {
      setCustomerName((prev) => prev || user.full_name || user.name || "");
      setCustomerEmail((prev) => prev || user.email || "");
    }, 0);
    return () => clearTimeout(updateProfile);
  }, [user]);

  const loadCatalog = useCallback(async () => {
    setCatalogLoading(true);
    setCatalogError("");

    try {
      const [svcRaw, styRaw] = await Promise.all([
        fetchBookingServices(),
        fetchBookingStylists(),
      ]);

      const normalizedSvc = svcRaw.map(normalizeService).filter((s) => s.apiId != null);
      const normalizedSty = styRaw
        .map(normalizeStylist)
        .filter((s) => s.apiId != null && s.isActive);

      setServicesList(normalizedSvc);
      allActiveStylists.current = normalizedSty;
      setStylistsList(normalizedSty);

      setSelectedServiceIds((prev) => {
        const validIds = new Set(normalizedSvc.map((s) => s.apiId));
        const kept = prev.filter((id) => validIds.has(Number(id)));
        if (kept.length > 0) return kept;
        return normalizedSvc[0] ? [normalizedSvc[0].apiId] : [];
      });

      setSelectedStylistId((prev) => {
        const validIds = new Set(normalizedSty.map((s) => String(s.apiId)));
        if (prev && validIds.has(String(prev))) return String(prev);
        return normalizedSty[0] ? String(normalizedSty[0].apiId) : "";
      });
    } catch (err) {
      setServicesList([]);
      setStylistsList([]);
      allActiveStylists.current = [];
      setCatalogError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load services and stylists from server."
      );
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    const request = setTimeout(() => { loadCatalog(); }, 0);
    return () => clearTimeout(request);
  }, [loadCatalog]);

  useEffect(() => {
    if (!canChooseCustomer || !isAuthenticated) return;
    let active = true;
    const customerTimer = setTimeout(() => {
      setCustomersLoading(true);
      setCustomerLoadError("");
      getCustomers({ per_page: 100 })
        .then((payload) => {
          if (!active) return;
          const list = Array.isArray(payload)
            ? payload
            : payload?.data?.data ?? payload?.data ?? payload?.customers ?? [];
          setCustomers(Array.isArray(list) ? list : []);
        })
        .catch((error) => {
          if (active) setCustomerLoadError(error?.message || "Could not load customers.");
        })
        .finally(() => {
          if (active) setCustomersLoading(false);
        });
    }, 0);
    return () => { active = false; clearTimeout(customerTimer); };
  }, [canChooseCustomer, isAuthenticated]);

  const selectedServices = useMemo(
    () =>
      servicesList.filter((s) =>
        selectedServiceIds.some((id) => Number(id) === Number(s.apiId))
      ),
    [servicesList, selectedServiceIds]
  );

  const primaryService = selectedServices[0] ?? null;
  const primaryServiceApiId = primaryService?.apiId ?? null;

  const selectedStylist = stylistsList.find(
    (st) => String(st.apiId) === String(selectedStylistId)
  );
  const selectedStylistApiId = selectedStylist?.apiId ?? null;

  useEffect(() => {
    if (!primaryServiceApiId || catalogLoading) return;
    let active = true;
    const request = setTimeout(() => {
      setStylistsLoading(true);
      fetchBookingStylists({ service_id: primaryServiceApiId })
        .then((payload) => {
          if (!active) return;
          const compatible = payload.map(normalizeStylist).filter((stylist) => stylist.apiId != null && stylist.isActive);
          // Some API deployments ignore service_id or return an empty filtered
          // list. Keep the active catalog available so customers can still
          // choose a stylist; availability remains validated by the server.
          const choices = compatible.length > 0 ? compatible : allActiveStylists.current;
          setStylistsList(choices);
          setSelectedStylistId((current) =>
            choices.some((stylist) => String(stylist.apiId) === String(current))
              ? String(current)
              : String(choices[0]?.apiId ?? "")
          );
        })
        .catch((error) => {
          if (active) {
            const fallback = allActiveStylists.current;
            setStylistsList(fallback);
            setSelectedStylistId((current) =>
              fallback.some((stylist) => String(stylist.apiId) === String(current))
                ? String(current)
                : String(fallback[0]?.apiId ?? "")
            );
            setSlotsError(error?.message || "Could not load specialists for this service. Please retry.");
          }
        })
        .finally(() => {
          if (active) setStylistsLoading(false);
        });
    }, 0);
    return () => { active = false; clearTimeout(request); };
  }, [primaryServiceApiId, catalogLoading]);

  useEffect(() => {
    if (stylistsLoading) return;
    if (!primaryServiceApiId || !selectedStylistApiId || !selectedDate) {
      const clearTimer = setTimeout(() => { setSlots([]); }, 0);
      return () => clearTimeout(clearTimer);
    }
    let active = true;
    const request = setTimeout(() => {
      setSlotsLoading(true);
      setSlotsError("");
      fetchBookingSlots({
        serviceId: primaryServiceApiId,
        stylistId: selectedStylistApiId,
        date: selectedDate,
      })
        .then((nextSlots) => {
          if (!active) return;
          setSlots(nextSlots);
          if (nextSlots.length > 0) {
            const first = formatTime(nextSlots[0]?.start_time ?? nextSlots[0]?.time ?? nextSlots[0]);
            setSelectedTime((prev) => {
              const exists = nextSlots.some(
                (s) => formatTime(s?.start_time ?? s?.time ?? s) === prev
              );
              return exists ? prev : first;
            });
          } else {
            setSelectedTime("");
          }
        })
        .catch((error) => {
          if (active) {
            setSlots([]);
            setSelectedTime("");
            setSlotsError(error?.message || "Could not load availability. Please retry.");
          }
        })
        .finally(() => {
          if (active) setSlotsLoading(false);
        });
    }, 0);

    return () => {
      active = false;
      clearTimeout(request);
    };
  }, [primaryServiceApiId, selectedStylistApiId, selectedDate, slotsRequestKey, stylistsLoading]);

  const redirectToAuth = (targetStep = 3) => {
    navigate("/login", {
      state: { from: location, reason: "booking_auth_required", step: targetStep },
    });
  };

  const toggleService = (apiId) => {
    if (!apiId) return;
    setSubmitError("");
    setSelectedTime("");
    setSlots([]);
    setSlotsError("");
    setSelectedServiceIds((prev) =>
      prev.length === 1 && Number(prev[0]) === Number(apiId) ? [] : [Number(apiId)]
    );
  };

  const filteredServices = useMemo(
    () =>
      selectedCategory === "All services"
        ? servicesList
        : servicesList.filter((s) => s.category === selectedCategory),
    [servicesList, selectedCategory]
  );

  const subtotal = selectedServices.reduce((sum, s) => sum + Number(s.price), 0);
  const taxAmount = Number((subtotal * TAX_RATE).toFixed(2));
  const totalPrice = Number((subtotal + taxAmount).toFixed(2));
  const totalDuration = selectedServices.reduce(
    (sum, s) => sum + Number(s.duration),
    0
  );

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!isAuthenticated) {
      redirectToAuth(3);
      return;
    }

    if (!primaryServiceApiId) {
      setSubmitError("សូមជ្រើសរើសសេវាកម្មដែលមាននៅលើ server មុនពេលបញ្ជាក់។");
      return;
    }

    if (!selectedStylistApiId) {
      setSubmitError("សូមជ្រើសរើសអ្នកជំនាញដែលមាននៅលើ server មុនពេលបញ្ជាក់។");
      return;
    }

    const bookingCustomerId = Number(customerId);
    if (canChooseCustomer && (!Number.isInteger(bookingCustomerId) || bookingCustomerId < 1)) {
      setSubmitError(
        "Select a customer before confirming this appointment."
      );
      return;
    }
    if (!selectedTime || !/^([01]\d|2[0-3]):[0-5]\d$/.test(selectedTime)) {
      setSubmitError("Choose an available appointment time before confirming.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const created = await submitBookingAppointment({
        ...(canChooseCustomer ? { customer_id: bookingCustomerId } : {}),
        service_id: Number(primaryServiceApiId),
        stylist_id: Number(selectedStylistApiId),
        appointment_date: selectedDate,
        start_time: selectedTime,
        notes: notes.trim() || undefined,
      });

      const displayName =
        customerName || user?.full_name || user?.name || "Customer";

      const newBooking = {
        id: created?.appointment_id ?? created?.id ?? `${selectedDate}-${selectedTime}-${selectedStylistApiId}`,
        services: selectedServices,
        serviceIds: selectedServiceIds,
        stylistId: selectedStylistApiId,
        stylistName: selectedStylist?.name,
        date: selectedDate,
        time: selectedTime,
        customerName: displayName,
        customerEmail,
        notes,
        totalDuration,
        subtotal,
        taxAmount,
        totalPrice,
        paymentMethod: "Pay at the salon",
        status: created?.status ?? "pending",
      };

      setConfirmedBookings((prev) => [newBooking, ...prev]);
      setIsConfirmed(true);
      if (onNextStep) onNextStep(newBooking);
    } catch (err) {
      const apiErrors = err?.errors ?? err?.response?.data?.errors;
      const firstValidation = apiErrors
        ? Object.values(apiErrors).flat()[0]
        : null;
      setSubmitError(
        firstValidation ||
          err?.response?.data?.message ||
          err?.message ||
          "Could not complete booking."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setSubmitError("");
    setStep(1);
    setSelectedServiceIds(servicesList[0] ? [servicesList[0].apiId] : []);
    setNotes("");
    loadCatalog();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#232028] flex flex-col justify-between font-sans">
      <div>
        <main className="max-w-7xl mx-auto px-6 sm:px-10 pt-10 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A9188] font-medium">
                {step === 3 ? "Almost yours" : "Your moment of care"}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-[42px] leading-tight text-[#232028] font-normal">
                {step === 3
                  ? "Make time for yourself."
                  : "A little time, just for you."}
              </h1>
              <p className="mt-2.5 text-sm text-[#8C837A]">
                {step === 3
                  ? "One last look at the details, then leave the rest to us."
                  : "Live services and specialists synced directly from the salon server."}
              </p>
            </div>

            <button
              type="button"
              onClick={loadCatalog}
              disabled={catalogLoading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E5DDD3] bg-white px-4 py-2 text-xs font-medium text-[#232028] hover:bg-[#FAF7F2] disabled:opacity-50"
            >
              <FiRefreshCw className={`h-3.5 w-3.5 ${catalogLoading ? "animate-spin" : ""}`} />
              <span>{catalogLoading ? "Syncing..." : "Refresh catalog"}</span>
            </button>
          </div>

          {catalogError && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
              <span>{catalogError}</span>
              <button
                type="button"
                onClick={loadCatalog}
                className="rounded-lg border border-rose-300 bg-white px-3 py-1 font-medium"
              >
                Retry
              </button>
            </div>
          )}

          {/* 3-Step Progress Bar */}
          <div className="mt-9 pb-5 border-b border-[#EDE7DF] grid grid-cols-3 gap-4 text-xs">
            <button
              type="button"
              disabled={isConfirmed}
              onClick={() => setStep(1)}
              className={`flex items-center gap-3 text-left cursor-pointer disabled:cursor-default ${
                step === 1
                  ? "font-medium text-[#232028]"
                  : step > 1
                    ? "text-[#5A524C]"
                    : "text-[#B3AAA0]"
              }`}
            >
              <span>{step > 1 ? <FiCheck className="inline w-3.5 h-3.5" /> : "01"}</span>
              <span>Select a service</span>
            </button>

            <button
              type="button"
              disabled={selectedServices.length === 0 || isConfirmed}
              onClick={() => setStep(2)}
              className={`flex items-center gap-3 text-left cursor-pointer disabled:cursor-not-allowed ${
                step === 2
                  ? "font-medium text-[#232028]"
                  : step > 2
                    ? "text-[#5A524C]"
                    : "text-[#B3AAA0]"
              }`}
            >
              <span>{step > 2 ? <FiCheck className="inline w-3.5 h-3.5" /> : "02"}</span>
              <span>Stylist &amp; time</span>
            </button>

            <button
              type="button"
              disabled={
                selectedServices.length === 0 ||
                !selectedDate ||
                !selectedTime ||
                slotsLoading ||
                !slots.some((slot) => formatTime(slot?.start_time ?? slot?.time ?? slot) === selectedTime) ||
                isConfirmed
              }
              onClick={() => setStep(3)}
              className={`flex items-center gap-3 text-left cursor-pointer disabled:cursor-not-allowed ${
                step === 3 ? "font-medium text-[#232028]" : "text-[#B3AAA0]"
              }`}
            >
              <span>03</span>
              <span>Review &amp; confirm</span>
            </button>
          </div>

          {isConfirmed ? (
            <div className="mt-8 rounded-2xl bg-white border border-[#EDE7DF] p-7 max-w-xl shadow-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3EE] px-3 py-1 text-[11px] font-medium text-[#3B6E4C]">
                <FiCheck className="w-3.5 h-3.5" />
                Appointment submitted
              </span>
              <h2 className="mt-3 font-serif text-2xl text-[#232028] font-normal">
                We look forward to seeing you, {confirmedBookings[0]?.customerName}.
              </h2>
              <p className="mt-1.5 text-xs text-[#8C837A]">
                {selectedStylist?.name} &middot; {selectedDate} at {selectedTime}{" "}
                &middot; {totalDuration} min total
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#232028] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#35313C]"
              >
                Book another visit
              </button>
            </div>
          ) : step === 3 ? (
            <div className="mt-8">
              <ReviewConfirmStepInline
                selectedServices={selectedServices}
                selectedStylist={selectedStylist}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                totalDuration={totalDuration}
                subtotal={subtotal}
                taxAmount={taxAmount}
                totalPrice={totalPrice}
                customerName={customerName}
                onChangeName={setCustomerName}
                customerEmail={customerEmail}
                onChangeEmail={setCustomerEmail}
                customers={customers}
                customersLoading={customersLoading}
                customerId={customerId}
                onChangeCustomerId={setCustomerId}
                canChooseCustomer={canChooseCustomer}
                customerLoadError={customerLoadError}
                notes={notes}
                onChangeNotes={setNotes}
                submitting={submitting}
                submitError={submitError}
                onBack={() => setStep(2)}
                onSubmit={handleConfirmBooking}
              />
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                {step === 1 && (
                  <>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {CATEGORIES.map((category) => {
                        const active = selectedCategory === category;
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer ${
                              active
                                ? "bg-[#232028] text-white"
                                : "bg-white text-[#5A524C] border border-[#EDE7DF]"
                            }`}
                          >
                            {category}
                          </button>
                        );
                      })}
                    </div>

                    {catalogLoading ? (
                      <div className="mt-6 rounded-2xl border border-[#EDE7DF] bg-white p-8 text-center text-sm text-[#8C837A]">
                        Loading services from server...
                      </div>
                    ) : filteredServices.length === 0 ? (
                      <div className="mt-6 rounded-2xl border border-[#EDE7DF] bg-white p-8 text-center text-sm text-[#8C837A]">
                        No services available from server for this category.
                      </div>
                    ) : (
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                        {filteredServices.map((service) => {
                          const isSelected = selectedServiceIds.some(
                            (id) => Number(id) === Number(service.apiId)
                          );
                          return (
                            <div
                              key={service.apiId}
                              onClick={() => toggleService(service.apiId)}
                              className={`group rounded-2xl bg-white p-3 cursor-pointer border ${
                                isSelected
                                  ? "border-[#232028]/30 shadow-md"
                                  : "border-[#EDE7DF] hover:border-[#D6CEC3]"
                              }`}
                            >
                              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2ECE4]">
                                {service.image ? (
                                  <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <div className="grid h-full place-items-center text-xs text-[#8C837A]">No image</div>
                                )}
                                {isSelected && (
                                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#232028]">
                                    <FiCheck className="w-3 h-3" />
                                    Selected
                                  </span>
                                )}
                              </div>

                              <div className="mt-3.5 px-1">
                                <h3 className="text-[15px] font-semibold text-[#232028]">
                                  {service.title}
                                </h3>
                                <p className="mt-1 text-xs text-[#9A9188] line-clamp-1">
                                  {service.description}
                                </p>
                                <div className="mt-4 flex items-center justify-between">
                                  <span className="text-xs text-[#6E655E]">
                                    {service.duration} min &middot;{" "}
                                    <strong className="text-[#232028]">
                                      ${service.price}
                                    </strong>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleService(service.apiId);
                                    }}
                                    className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5DDD3]"
                                  >
                                    {isSelected ? "Selected" : "Select"}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}

                {step === 2 && (
                  <StylistTimeStepInline
                    stylists={stylistsList}
                    loadingCatalog={catalogLoading || stylistsLoading}
                    selectedStylistId={selectedStylistId}
                    onSelectStylist={(id) => {
                      setSelectedStylistId(id);
                      setSelectedTime("");
                      setSlots([]);
                      setSlotsError("");
                    }}
                    selectedDate={selectedDate}
                    onSelectDate={(date) => {
                      setSelectedDate(date);
                      setSelectedTime("");
                      setSlots([]);
                      setSlotsError("");
                    }}
                    selectedTime={selectedTime}
                    onSelectTime={setSelectedTime}
                    slots={slots}
                    slotsLoading={slotsLoading}
                    slotsError={slotsError}
                    onRetrySlots={() => {
                      if (primaryServiceApiId) {
                        setStylistsLoading(true);
                        fetchBookingStylists({ service_id: primaryServiceApiId })
                          .then((payload) => {
                            const compatible = payload.map(normalizeStylist).filter((stylist) => stylist.apiId != null && stylist.isActive);
                            const choices = compatible.length > 0 ? compatible : allActiveStylists.current;
                            setStylistsList(choices);
                            setSelectedStylistId((current) => choices.some((stylist) => String(stylist.apiId) === String(current)) ? String(current) : String(choices[0]?.apiId ?? ""));
                            setSlotsError("");
                          })
                          .catch(() => {
                            const fallback = allActiveStylists.current;
                            setStylistsList(fallback);
                            setSelectedStylistId((current) => fallback.some((stylist) => String(stylist.apiId) === String(current)) ? String(current) : String(fallback[0]?.apiId ?? ""));
                            setSlotsError("");
                          })
                          .finally(() => setStylistsLoading(false));
                      }
                      setSlotsRequestKey((key) => key + 1);
                    }}
                    onBack={() => setStep(1)}
                    onNext={() => {
                      if (!isAuthenticated) {
                        redirectToAuth(3);
                        return;
                      }
                      setStep(3);
                    }}
                    isAuthenticated={isAuthenticated}
                  />
                )}
              </div>

              <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
                <div className="rounded-2xl bg-white border border-[#EDE7DF] p-6 shadow-xs">
                  <h2 className="font-serif text-xl text-[#232028] font-normal">
                    Your visit
                  </h2>

                  {selectedServices.length > 0 ? (
                    <>
                      <div className="mt-4 pb-4 border-b border-[#EDE7DF] space-y-3">
                        {selectedServices.map((service) => (
                          <div
                            key={service.apiId}
                            className="flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#232028] truncate">
                                {service.title}
                              </p>
                              <p className="text-xs text-[#9A9188]">
                                {service.duration} min &middot; ${service.price}
                              </p>
                            </div>
                            {step === 1 && (
                              <button
                                type="button"
                                onClick={() => toggleService(service.apiId)}
                                className="p-1.5 text-[#9A9188] hover:text-[#232028]"
                              >
                                <FiX className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-baseline justify-between">
                        <p className="text-2xl font-semibold text-[#232028]">
                          ${subtotal.toFixed(2)}
                        </p>
                        <span className="text-xs text-[#6E655E]">
                          {totalDuration} min total
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className="mt-4 text-xs text-[#9A9188]">
                      {catalogLoading
                        ? "Loading services..."
                        : "Choose at least one service from the server catalog."}
                    </p>
                  )}

                  {step === 1 && (
                    <button
                      type="button"
                      disabled={selectedServices.length === 0 || catalogLoading}
                      onClick={() => setStep(2)}
                      className="mt-6 w-full inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#232028] px-4 py-3 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-50"
                    >
                      <span>Choose stylist &amp; time</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>

      <footer className="border-t border-[#EDE7DF] py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9A9188]">
          <p>Thoughtful care. Expert hands. A beautiful you.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 hover:text-[#232028]"
          >
            <span>Need a hand? Contact the salon</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
