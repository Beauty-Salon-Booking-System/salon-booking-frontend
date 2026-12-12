// src/hooks/useBookingFlow.js
import { useEffect, useState } from "react";
import { serviceCatalogService } from "../services/serviceCatalogService";
import { stylistService } from "../services/stylistService";
import { availabilityService } from "../services/availabilityService";
import { appointmentService } from "../services/appointmentService";

export function useBookingFlow() {
  const [services, setServices] = useState([]);
  const [stylists, setStylists] = useState([]);
  const [slots, setSlots] = useState([]);

  const [serviceId, setServiceId] = useState("");
  const [stylistId, setStylistId] = useState("");
  const [date, setDate] = useState("2026-12-10");
  const [selectedSlot, setSelectedSlot] = useState(null);

  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [createdAppointment, setCreatedAppointment] = useState(null);

  useEffect(() => {
    serviceCatalogService
      .getAll({ is_active: true, per_page: 50 })
      .then((res) => setServices(res.data || []))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    setStylistId("");
    setSlots([]);
    setSelectedSlot(null);
    if (!serviceId) {
      setStylists([]);
      return;
    }
    stylistService
      .getAll({ service_id: serviceId, per_page: 50 })
      .then((res) => setStylists(res.data || []))
      .catch((err) => setError(err.message));
  }, [serviceId]);

  useEffect(() => {
    setSelectedSlot(null);
    if (!serviceId || !stylistId || !date) {
      setSlots([]);
      return;
    }
    setLoadingSlots(true);
    setError(null);
    availabilityService
      .getSlots({
        service_id: Number(serviceId),
        stylist_id: Number(stylistId),
        date,
      })
      .then((res) => setSlots(res.data?.slots || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingSlots(false));
  }, [serviceId, stylistId, date]);

  const submitBooking = async ({ customerId } = {}) => {
    if (!serviceId || !stylistId || !date || !selectedSlot) {
      setError("សូមជ្រើសរើសសេវាកម្ម ជាង កាលបរិច្ឆេទ និងម៉ោងទំនេរ។");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await appointmentService.create({
        ...(customerId ? { customer_id: Number(customerId) } : {}),
        stylist_id: Number(stylistId),
        service_id: Number(serviceId),
        appointment_date: date,
        start_time: selectedSlot.start_time,
      });
      setCreatedAppointment(res.data);

      const refreshed = await availabilityService.getSlots({
        service_id: Number(serviceId),
        stylist_id: Number(stylistId),
        date,
      });
      setSlots(refreshed.data?.slots || []);
      setSelectedSlot(null);
      return res.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    services,
    stylists,
    slots,
    serviceId,
    setServiceId,
    stylistId,
    setStylistId,
    date,
    setDate,
    selectedSlot,
    setSelectedSlot,
    loadingSlots,
    submitting,
    error,
    createdAppointment,
    submitBooking,
  };
}