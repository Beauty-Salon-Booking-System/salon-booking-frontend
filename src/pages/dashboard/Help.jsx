const Icon = ({ children }) => (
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
    {children}
  </svg>
);

const headsetIcon = (
  <Icon>
    <path d="M4 14v-3a8 8 0 0 1 16 0v3M20 17a4 4 0 0 1-4 4h-3" />
    <rect x="3" y="12" width="4" height="6" rx="1" />
    <rect x="17" y="12" width="4" height="6" rx="1" />
  </Icon>
);

const banknoteIcon = (
  <Icon>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M6 12h.01M18 12h.01" />
  </Icon>
);

const badgeIcon = (
  <Icon>
    <rect x="3" y="7" width="18" height="14" rx="2" />
    <path d="M9 7V3h6v4M7 17h4M15 13h2M15 17h2" />
    <circle cx="9" cy="13" r="1.5" />
  </Icon>
);

const messageIcon = (
  <Icon>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h7" />
  </Icon>
);

const guides = [
  {
    icon: headsetIcon,
    title: "Front-Desk Check-In",
    text: "Learn how to seat walk-ins, manage lounge wait times, and assign stylists.",
  },
  {
    icon: banknoteIcon,
    title: "Invoices & Payouts",
    text: "Configure card settlements, refunds, and automated daily close summaries.",
  },
  {
    icon: badgeIcon,
    title: "Staff & Permissions",
    text: "Set stylist commission splits, shift schedules, and front-desk role access.",
  },
];

const faqs = [
  {
    q: "How do I reassign an appointment to another stylist?",
    a: "Open the booking from Appointments or the Receptionist queue, select the stylist field, and save to notify the client automatically.",
  },
  {
    q: "Where can I export monthly tax and commission reports?",
    a: "Navigate to Reports and click Export CSV next to Monthly Revenue Close or Staff Commission Ledger.",
  },
  {
    q: "How do I enable SMS reminders for upcoming visits?",
    a: "Go to Settings, open the Notifications section, and toggle 24-hour SMS appointment reminders.",
  },
];

export default function HelpSupport({ onContactSupport = () => {}, onOpenGuide = () => {} }) {
  return (
    <main className="min-h-screen bg-gray-100 px-4 py-6 text-gray-900 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Help & Support</h1>
            <p className="mt-1 text-sm text-gray-500">
              Guides, keyboard shortcuts, and direct studio support
            </p>
          </div>
          <button
            type="button"
            onClick={onContactSupport}
            className="flex items-center gap-2 rounded-lg bg-yellow-900 px-4 py-3 text-sm font-semibold text-white hover:bg-yellow-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-700 focus-visible:ring-offset-2"
          >
            {messageIcon}
            Contact support
          </button>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Guides">
          {guides.map(({ icon, title, text }) => (
            <button
              key={title}
              type="button"
              onClick={() => onOpenGuide(title)}
              className="flex flex-col items-start rounded-xl border border-gray-200 bg-white p-6 text-left transition-colors hover:border-yellow-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-700"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-yellow-900">
                {icon}
              </span>
              <span className="mt-4 font-semibold">{title}</span>
              <span className="mt-2 text-sm leading-relaxed text-gray-500">{text}</span>
            </button>
          ))}
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="font-semibold">Frequently Asked Questions</h2>
          <dl className="mt-4 divide-y divide-gray-200">
            {faqs.map(({ q, a }) => (
              <div key={q} className="py-4 last:pb-2">
                <dt className="text-sm font-semibold">{q}</dt>
                <dd className="mt-1 text-sm text-gray-500">{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}