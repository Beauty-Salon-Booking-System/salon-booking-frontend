import api from "./api";
import { getServices } from "./serviceApi";
import { getStaff } from "./Staffapi";
import { getAvailability, createAppointment } from "./appointmentApi";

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
  try {
    const payload = await getStaff({
      page: 1,
      per_page: 50,
      ...params,
    });
    return toArray(payload, ["stylists", "staff"]);
  } catch {
    const res = await api.get("/stylists", { params: { per_page: 50 } });
    return toArray(unwrap(res), ["stylists", "staff"]);
  }
}

export async function fetchBookingSlots({ serviceId, stylistId, date }) {
  if (!serviceId || !stylistId || !date) return [];
  const payload = await getAvailability({
    service_id: Number(serviceId),
    stylist_id: Number(stylistId),
    date,
  });
  const data = payload?.data ?? payload ?? {};
  return Array.isArray(data?.slots) ? data.slots : [];
}

export async function submitBookingAppointment(payload) {
  const res = await createAppointment(payload);
  return res?.data ?? res;
}