import { getServices } from "./serviceApi";
import { getStaff } from "./Staffapi";
import { getAvailability, createAppointment } from "./appointmentApi";

const toArray = (payload, keys = []) => {
  const pending = [payload];
  const seen = new Set();
  while (pending.length) {
    const value = pending.shift();
    if (!value || typeof value !== "object" || seen.has(value)) continue;
    seen.add(value);
    if (Array.isArray(value)) return value;
    for (const key of keys) {
      if (Array.isArray(value[key])) return value[key];
      if (value[key] && typeof value[key] === "object") pending.push(value[key]);
    }
    if (value.data && typeof value.data === "object") pending.push(value.data);
  }
  return [];
};

export async function fetchBookingServices(params = {}) {
  const payload = await getServices({
    page: 1,
    per_page: 50,
    is_active: true,
    ...params,
  });
  return toArray(payload, ["services"]);
}

export async function fetchBookingStylists(params = {}) {
  const payload = await getStaff({ page: 1, per_page: 100, ...params });
  return toArray(payload, ["stylists", "staff"]);
}

export async function fetchBookingSlots({ serviceId, stylistId, date }) {
  const verifiedServiceId = Number(serviceId);
  const verifiedStylistId = Number(stylistId);
  if (!Number.isInteger(verifiedServiceId) || verifiedServiceId < 1 ||
      !Number.isInteger(verifiedStylistId) || verifiedStylistId < 1 || !date) return [];
  const payload = await getAvailability({
    service_id: verifiedServiceId,
    stylist_id: verifiedStylistId,
    date,
  });
  const data = payload?.data ?? payload ?? {};
  if (!Array.isArray(data?.slots)) return [];
  const unique = new Map();
  for (const slot of data.slots) {
    const rawTime = slot?.start_time ?? slot?.time ?? slot;
    const match = String(rawTime ?? "").match(/^(\d{1,2}):(\d{2})/);
    if (!match) continue;
    const time = `${match[1].padStart(2, "0")}:${match[2]}`;
    if (!unique.has(time)) {
      unique.set(time, { ...(slot && typeof slot === "object" ? slot : {}), start_time: time });
    }
  }
  return Array.from(unique.values());
}

export async function submitBookingAppointment(payload) {
  const serviceId = Number(payload?.service_id);
  const stylistId = Number(payload?.stylist_id);
  const customerId = payload?.customer_id == null ? null : Number(payload.customer_id);
  if (!Number.isInteger(serviceId) || serviceId < 1 || !Number.isInteger(stylistId) || stylistId < 1) {
    throw new Error("Choose a valid service and stylist before booking.");
  }
  if (customerId != null && (!Number.isInteger(customerId) || customerId < 1)) {
    throw new Error("Choose a valid customer before booking.");
  }
  const res = await createAppointment({
    ...(customerId == null ? {} : { customer_id: customerId }),
    service_id: serviceId,
    stylist_id: stylistId,
    appointment_date: payload.appointment_date,
    start_time: payload.start_time,
    ...(payload.notes ? { notes: payload.notes } : {}),
  });
  return res?.data?.appointment ?? res?.data ?? res?.appointment ?? res;
}
