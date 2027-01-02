import { getServices } from "./serviceApi";
import { getStaff } from "./Staffapi";
import { getAvailability, createAppointment } from "./appointmentApi";

const toArray = (payload, keys = []) => {
  if (Array.isArray(payload)) return payload;
  for (const key of keys) {
    if (Array.isArray(payload?.[key])) return payload[key];
  }
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.data)) return payload.data.data;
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
  const payload = await getStaff({ page: 1, per_page: 50, ...params });
  return toArray(payload, ["stylists", "staff"]);
}

export async function fetchBookingSlots({ serviceId, stylistId, date }) {
  if (!serviceId || !stylistId || !date) return [];
  const payload = await getAvailability({
    service_id: Number(serviceId),
    stylist_id: Number(stylistId),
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
  const res = await createAppointment(payload);
  return res?.data?.appointment ?? res?.data ?? res?.appointment ?? res;
}
