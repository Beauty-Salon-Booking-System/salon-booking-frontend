import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiCheck, FiClock, FiPlus, FiRefreshCw } from "react-icons/fi";
import { cancelAppointment as cancelAppointmentRequest, getAppointments } from "../../services/appointmentApi";
import { toLocalDateISO } from "../../utils/date";

function appointmentId(appointment) {
  return appointment?.appointment_id ?? appointment?.id;
}

function appointmentDate(appointment) {
  return String(appointment?.appointment_date ?? appointment?.date ?? "").slice(0, 10);
}

function displayTime(value) {
  const match = String(value ?? "").match(/^(\d{1,2}):(\d{2})/);
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : "Time not set";
}

function displayDate(value) {
  if (!value) return "Date not set";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

function appointmentName(appointment) {
  return appointment?.service?.service_name ?? appointment?.service_name ?? appointment?.service?.name ?? "Salon service";
}

function AppointmentCard({ appointment, onCancel, busy }) {
  const status = String(appointment?.status ?? "pending").replaceAll("_", " ");
  const service = appointmentName(appointment);
  const stylist = appointment?.stylist?.full_name ?? appointment?.stylist_name ?? "Stylist to be assigned";
  const amount = appointment?.service?.price ?? appointment?.price;

  return (
    <article className="rounded-xl border border-[#e9e5e2] bg-white p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="font-serif text-lg text-[#302f43]">{service}</h2>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#504e5d]">
            <span>{displayDate(appointmentDate(appointment))}</span>
            <span aria-hidden="true">·</span>
            <span>{displayTime(appointment?.start_time)}</span>
          </p>
          <p className="mt-1 text-xs text-[#85818a]">With {stylist}</p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-sm bg-[#edf3fc] px-2 py-1 text-[0.65rem] font-medium capitalize text-[#315b91]">
            <FiCheck aria-hidden="true" className="h-3 w-3" /> {status}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          {amount != null && <p className="text-sm font-semibold text-[#302f43]">${Number(amount).toFixed(2)}</p>}
          {["pending", "confirmed"].includes(String(appointment?.status).toLowerCase()) && (
            <button
              type="button"
              disabled={busy}
              onClick={() => onCancel(appointment)}
              className="rounded-md border border-[#e9e5e2] px-3 py-1.5 text-xs font-medium text-[#a34c45] disabled:opacity-50"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Myappointment() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelAppointment, setCancelAppointment] = useState(null);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const payload = await getAppointments({ per_page: 100 });
      const list = Array.isArray(payload)
        ? payload
        : payload?.data?.data ?? payload?.data ?? payload?.appointments ?? [];
      setAppointments(Array.isArray(list) ? list : []);
    } catch (requestError) {
      setError(requestError?.message || "Could not load your appointments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const request = setTimeout(() => { loadAppointments(); }, 0);
    return () => clearTimeout(request);
  }, [loadAppointments]);

  const { upcoming, past } = useMemo(() => {
    const today = toLocalDateISO();
    return {
      upcoming: appointments.filter((appointment) => !["cancelled", "no_show", "completed"].includes(String(appointment?.status).toLowerCase()) && appointmentDate(appointment) >= today),
      past: appointments.filter((appointment) => ["cancelled", "no_show", "completed"].includes(String(appointment?.status).toLowerCase()) || appointmentDate(appointment) < today),
    };
  }, [appointments]);

  const confirmCancellation = async () => {
    const id = appointmentId(cancelAppointment);
    if (!id || cancelLoading) return;
    setCancelLoading(true);
    setError("");
    try {
      await cancelAppointmentRequest(id, { cancellation_reason: "Cancelled by customer" });
      setCancelAppointment(null);
      setNotice(`${appointmentName(cancelAppointment)} was cancelled.`);
      await loadAppointments();
    } catch (requestError) {
      setError(requestError?.message || "Could not cancel this appointment.");
    } finally {
      setCancelLoading(false);
    }
  };

  const visibleAppointments = activeTab === "upcoming" ? upcoming : past;

  return (
    <main className="min-h-screen bg-[#fbf9f6] px-4 py-8 text-[#302f43] sm:px-7 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-wide text-[#915a3b]">Your appointments</p>
            <h1 className="mt-2 font-serif text-3xl">Good things on your calendar.</h1>
            <p className="mt-2 text-sm text-[#85818a]">Manage visits saved to your account.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={loadAppointments} disabled={loading} className="inline-flex items-center gap-2 rounded-md border border-[#e9e5e2] bg-white px-3 py-2 text-xs font-medium disabled:opacity-50">
              <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh
            </button>
            <Link to="/book" className="inline-flex items-center gap-2 rounded-md bg-[#302f43] px-4 py-2 text-xs font-medium text-white">
              <FiPlus aria-hidden="true" /> Book a visit
            </Link>
          </div>
        </header>

        {error && (
          <div role="alert" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <span>{error}</span>
            <button type="button" onClick={loadAppointments} className="rounded border border-rose-300 bg-white px-3 py-1.5 text-xs">Retry</button>
          </div>
        )}
        {notice && <div role="status" className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</div>}

        <div className="mt-7 flex gap-2" role="tablist" aria-label="Appointment history">
          {[{ key: "upcoming", label: `Upcoming (${upcoming.length})` }, { key: "past", label: `Past visits (${past.length})` }].map((tab) => (
            <button key={tab.key} type="button" role="tab" aria-selected={activeTab === tab.key} onClick={() => setActiveTab(tab.key)} className={`rounded-md border px-4 py-2 text-xs font-medium ${activeTab === tab.key ? "border-[#302f43] bg-[#302f43] text-white" : "border-[#e9e5e2] bg-white text-[#504e5d]"}`}>
              {tab.label}
            </button>
          ))}
        </div>

        <section className="mt-6 space-y-3" aria-label={activeTab === "upcoming" ? "Upcoming appointments" : "Past appointments"}>
          {loading ? (
            <div className="rounded-xl border border-[#e9e5e2] bg-white px-5 py-10 text-center text-sm text-[#85818a]"><FiClock className="mx-auto mb-2" />Loading appointments...</div>
          ) : visibleAppointments.length ? (
            visibleAppointments.map((appointment, index) => (
              <AppointmentCard key={appointmentId(appointment) ?? `${appointmentDate(appointment)}-${index}`} appointment={appointment} onCancel={setCancelAppointment} busy={cancelLoading} />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-[#dcd5cf] bg-white px-5 py-10 text-center">
              <FiCalendar className="mx-auto h-6 w-6 text-[#a59a91]" />
              <h2 className="mt-3 font-serif text-xl">No {activeTab} appointments found.</h2>
              {activeTab === "upcoming" && <Link to="/book" className="mt-4 inline-flex items-center gap-2 text-xs font-medium underline">Find a time <FiPlus /></Link>}
            </div>
          )}
        </section>
      </div>

      {cancelAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24212f]/40 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCancelAppointment(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="cancel-dialog-title" className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
            <h2 id="cancel-dialog-title" className="font-serif text-xl text-[#302f43]">Cancel this visit?</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#77737d]">This request will be sent to the salon.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" disabled={cancelLoading} onClick={() => setCancelAppointment(null)} className="rounded-md border border-[#e9e5e2] px-4 py-2 text-xs">Keep appointment</button>
              <button type="button" disabled={cancelLoading} onClick={confirmCancellation} className="rounded-md bg-[#a34c45] px-4 py-2 text-xs text-white disabled:opacity-50">{cancelLoading ? "Sending..." : "Cancel visit"}</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
