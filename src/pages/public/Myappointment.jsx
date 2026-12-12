import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiCalendar,
  FiCheck,
  FiClock,
  FiMapPin,
  FiPlus,
  FiUser,
  FiX,
} from 'react-icons/fi';

const UPCOMING_APPOINTMENTS = [
  {
    id: 'haircut',
    month: 'NOV',
    day: '24',
    service: 'Signature haircut',
    date: 'Tuesday, November 24',
    time: '10:00 – 11:00 AM',
    stylist: 'Sophie Bennett',
    duration: '60 minutes',
    location: 'Belle, Riverside',
    price: '$52.50',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=320&h=240&q=80',
  },
  {
    id: 'facial',
    month: 'DEC',
    day: '02',
    service: 'Radiance facial',
    date: 'Wednesday, December 2',
    time: '2:00 – 3:00 PM',
    stylist: 'Mia Chen',
    duration: '60 minutes',
    location: 'Belle, Riverside',
    price: '$78.75',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=320&h=240&q=80',
  },
];

const PAST_APPOINTMENTS = [
  {
    id: 'manicure',
    service: 'Classic manicure',
    date: 'Nov 5, 2026',
    stylist: 'Ava Wilson',
    price: '$36.75',
  },
  {
    id: 'massage',
    service: 'Relaxation massage',
    date: 'Oct 21, 2026',
    stylist: 'Mia Chen',
    price: '$89.25',
  },
  {
    id: 'brows',
    service: 'Brow sculpt & tint',
    date: 'Oct 8, 2026',
    stylist: 'Ava Wilson',
    price: '$31.50',
  },
  {
    id: 'gloss',
    service: 'Balayage & gloss',
    date: 'Sep 17, 2026',
    stylist: 'Sophie Bennett',
    price: '$157.50',
  },
  {
    id: 'facial-past',
    service: 'Radiance facial',
    date: 'Sep 2, 2026',
    stylist: 'Mia Chen',
    price: '$78.75',
  },
  {
    id: 'haircut-past',
    service: 'Signature haircut',
    date: 'Aug 19, 2026',
    stylist: 'Sophie Bennett',
    price: '$52.50',
  },
];

function AppointmentCard({ appointment, onCancel, onReschedule }) {
  return (
    <article className="rounded-xl border border-[#e9e5e2] bg-white p-3.5 sm:p-4">
      <div className="grid grid-cols-[3.1rem_4.7rem_minmax(0,1fr)] gap-3 sm:grid-cols-[3.1rem_4.7rem_minmax(0,1fr)_auto] sm:items-center sm:gap-4">
        <div className="flex h-[4.25rem] w-[3.1rem] flex-col items-center justify-center rounded-md bg-[#f5ece9] text-[#915a3b]">
          <span className="text-[0.6rem] font-medium tracking-wide">
            {appointment.month}
          </span>
          <span className="mt-1 font-serif text-xl leading-none text-[#333247]">
            {appointment.day}
          </span>
        </div>

        <img
          src={appointment.image}
          alt=""
          className="h-[4.25rem] w-[4.7rem] rounded-md object-cover"
        />

        <div className="col-span-3 min-w-0 sm:col-span-1">
          <h2 className="font-serif text-lg leading-tight text-[#302f43]">
            {appointment.service}
          </h2>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] font-medium text-[#38374b]">
            <span>{appointment.date}</span>
            <span aria-hidden="true" className="text-[#aaa4a0]">·</span>
            <span>{appointment.time}</span>
          </p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-[0.65rem] text-[#85818a]">
            <span>With {appointment.stylist}</span>
            <span aria-hidden="true">·</span>
            <span>{appointment.duration}</span>
            <span aria-hidden="true">·</span>
            <span>{appointment.location}</span>
          </p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-sm bg-[#edf3fc] px-1.5 py-0.5 text-[0.6rem] font-medium text-[#315b91]">
            <FiCheck aria-hidden="true" className="h-3 w-3" />
            Confirmed
          </span>
        </div>

        <div className="col-span-3 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end sm:self-stretch">
          <p className="text-sm font-semibold text-[#302f43] sm:text-base">
            {appointment.price}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onReschedule(appointment)}
              className="rounded-md border border-[#e9e5e2] px-3 py-1.5 text-[0.65rem] font-medium text-[#343348] transition-colors hover:border-[#302f43] hover:bg-[#faf8f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#302f43]"
            >
              Reschedule
            </button>
            <button
              type="button"
              onClick={() => onCancel(appointment)}
              className="rounded-md border border-[#e9e5e2] px-3 py-1.5 text-[0.65rem] font-medium text-[#343348] transition-colors hover:border-[#b45d56] hover:text-[#a34c45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#302f43]"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Myappointment() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [appointments, setAppointments] = useState(UPCOMING_APPOINTMENTS);
  const [cancelAppointment, setCancelAppointment] = useState(null);
  const [notice, setNotice] = useState('');
  const [showBookingLink, setShowBookingLink] = useState(false);

  const confirmCancellation = () => {
    setAppointments((current) =>
      current.filter((appointment) => appointment.id !== cancelAppointment.id)
    );
    setNotice(`${cancelAppointment.service} was cancelled.`);
    setShowBookingLink(false);
    setCancelAppointment(null);
  };

  const handleReschedule = (appointment) => {
    setNotice(`Choose a new time for ${appointment.service} in booking.`);
    setShowBookingLink(true);
  };

  return (
    <main className="min-h-screen bg-[#fbf9f6] px-4 py-8 text-[#302f43] sm:px-7 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.08em] text-[#915a3b]">
              Your beauty diary
            </p>
            <h1 className="mt-2 font-serif text-[1.8rem] leading-tight tracking-[-0.025em] text-[#302f43] sm:text-[2rem]">
              Good things on your calendar.
            </h1>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#85818a] sm:text-sm">
              Manage your visits, revisit your favorites, and make a little time
              for you.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-md bg-[#302f43] px-4 text-xs font-medium text-white transition-colors hover:bg-[#45445a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#302f43]"
          >
            <FiPlus aria-hidden="true" className="h-3.5 w-3.5" />
            Book a new visit
          </Link>
        </header>

        <div className="mt-7 flex gap-2" role="tablist" aria-label="Appointment history">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'upcoming'}
            onClick={() => setActiveTab('upcoming')}
            className={`rounded-md border px-4 py-2 text-[0.68rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#302f43] ${
              activeTab === 'upcoming'
                ? 'border-[#302f43] bg-[#302f43] text-white'
                : 'border-[#e9e5e2] bg-white text-[#504e5d] hover:bg-[#f5f2ef]'
            }`}
          >
            Upcoming ({appointments.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'past'}
            onClick={() => setActiveTab('past')}
            className={`rounded-md border px-4 py-2 text-[0.68rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#302f43] ${
              activeTab === 'past'
                ? 'border-[#302f43] bg-[#302f43] text-white'
                : 'border-[#e9e5e2] bg-white text-[#504e5d] hover:bg-[#f5f2ef]'
            }`}
          >
            Past history (6)
          </button>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-[#e9e5e2] bg-white px-4 py-3 text-xs text-[#504e5d]"
          >
            <span>{notice}</span>
            <div className="flex shrink-0 items-center gap-2">
              {showBookingLink && (
                <Link
                  to="/book"
                  className="text-xs font-medium text-[#302f43] underline underline-offset-4"
                >
                  Choose a time
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setNotice('');
                  setShowBookingLink(false);
                }}
                aria-label="Dismiss notification"
                className="rounded p-1 text-[#85818a] hover:bg-[#f5f2ef] hover:text-[#302f43]"
              >
                <FiX aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'upcoming' ? (
          <section className="mt-7" aria-label="Upcoming appointments">
            <p className="mb-2.5 text-[0.6rem] font-medium uppercase tracking-wide text-[#77737d]">
              Upcoming appointments
            </p>
            {appointments.length > 0 ? (
              <div className="space-y-3">
                {appointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    onCancel={setCancelAppointment}
                    onReschedule={handleReschedule}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#dcd5cf] bg-white px-5 py-10 text-center">
                <FiCalendar
                  aria-hidden="true"
                  className="mx-auto h-6 w-6 text-[#a59a91]"
                />
                <h2 className="mt-3 font-serif text-xl">Nothing on the calendar yet.</h2>
                <p className="mt-1 text-xs text-[#85818a]">
                  Your next little reset is just around the corner.
                </p>
                <Link
                  to="/book"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#302f43] underline underline-offset-4"
                >
                  Find a time <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            )}

            <aside className="mt-6 rounded-lg bg-[#f5ece9] px-4 py-3.5">
              <h2 className="text-xs font-semibold text-[#302f43]">
                Plans changed? You’re in control.
              </h2>
              <p className="mt-1 text-[0.65rem] leading-relaxed text-[#85818a]">
                Change or cancel up to 2 hours before your appointment. After
                that, please call the salon.
              </p>
            </aside>

            <section className="mt-7" aria-labelledby="last-visit-heading">
              <h2
                id="last-visit-heading"
                className="font-serif text-lg text-[#302f43]"
              >
                Your last little reset
              </h2>
              <div className="mt-2 flex flex-col gap-3 rounded-lg border border-[#e9e5e2] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xs font-semibold text-[#302f43]">
                    Classic manicure
                  </h3>
                  <p className="mt-1 text-[0.65rem] text-[#85818a]">
                    Nov 5, 2026 <span aria-hidden="true">·</span> With Ava
                    Wilson <span aria-hidden="true">·</span> $36.75
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="inline-flex items-center gap-1 rounded-sm bg-[#eaf3ed] px-2 py-1 text-[0.6rem] font-medium text-[#47765b]">
                    <FiCheck aria-hidden="true" className="h-3 w-3" />
                    Completed
                  </span>
                  <Link
                    to="/book"
                    className="rounded-md border border-[#e9e5e2] px-4 py-2 text-[0.65rem] font-medium text-[#343348] transition-colors hover:bg-[#faf8f6]"
                  >
                    Book again
                  </Link>
                </div>
              </div>
            </section>
          </section>
        ) : (
          <section className="mt-7" aria-label="Past appointment history">
            <p className="mb-2.5 text-[0.6rem] font-medium uppercase tracking-wide text-[#77737d]">
              Your past visits
            </p>
            <div className="divide-y divide-[#eee9e5] rounded-xl border border-[#e9e5e2] bg-white px-4">
              {PAST_APPOINTMENTS.map((appointment, index) => (
                <article
                  key={appointment.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-full bg-[#f5ece9] p-2 text-[#915a3b]">
                      <FiClock aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-xs font-semibold text-[#302f43]">
                        {appointment.service}
                      </h2>
                      <p className="mt-1 text-[0.65rem] text-[#85818a]">
                        {appointment.date} <span aria-hidden="true">·</span> With{' '}
                        {appointment.stylist} <span aria-hidden="true">·</span>{' '}
                        {appointment.price}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 pl-11 sm:justify-end sm:pl-0">
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#eaf3ed] px-2 py-1 text-[0.6rem] font-medium text-[#47765b]">
                      <FiCheck aria-hidden="true" className="h-3 w-3" />
                      Completed
                    </span>
                    {index === 0 && (
                      <Link
                        to="/book"
                        className="rounded-md border border-[#e9e5e2] px-4 py-2 text-[0.65rem] font-medium text-[#343348] transition-colors hover:bg-[#faf8f6]"
                      >
                        Book again
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-8 flex flex-col gap-2 border-t border-[#e9e5e2] pt-5 text-[0.65rem] text-[#85818a] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5">
            <FiUser aria-hidden="true" className="h-3.5 w-3.5" />
            A little time for you, whenever you need it.
          </p>
          <p className="flex items-center gap-1.5">
            <FiMapPin aria-hidden="true" className="h-3.5 w-3.5" />
            Belle Beauty Studio · Riverside
          </p>
        </footer>
      </div>

      {cancelAppointment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#24212f]/40 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCancelAppointment(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
          >
            <h2
              id="cancel-dialog-title"
              className="font-serif text-xl text-[#302f43]"
            >
              Cancel this visit?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#77737d]">
              Your {cancelAppointment.service} appointment will be removed from
              your upcoming visits.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCancelAppointment(null)}
                className="rounded-md border border-[#e9e5e2] px-4 py-2 text-xs font-medium text-[#504e5d] hover:bg-[#faf8f6]"
              >
                Keep appointment
              </button>
              <button
                type="button"
                onClick={confirmCancellation}
                className="rounded-md bg-[#a34c45] px-4 py-2 text-xs font-medium text-white hover:bg-[#8e3f39]"
              >
                Cancel visit
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}