import { useState } from 'react'

function HeadsetIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
    </svg>
  )
}

function BanknoteIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  )
}

function IdBadgeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="16" height="18" x="4" y="4" rx="2" />
      <path d="M9 2v4M15 2v4" />
      <circle cx="12" cy="11" r="2.25" />
      <path d="M8.5 17.5a3.5 3.5 0 0 1 7 0" />
    </svg>
  )
}

function MessageSquareIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8M8 13h5" />
    </svg>
  )
}

const GUIDE_CARDS = [
  {
    id: 'front-desk',
    title: 'Front-Desk Check-In',
    description:
      'Learn how to seat walk-ins, manage lounge wait times, and assign stylists.',
    Icon: HeadsetIcon,
    steps: [
      'Open Receptionist from the sidebar to see today’s queue and walk-in list.',
      'Mark arrived guests as Checked In and track estimated lounge wait times.',
      'Assign an available stylist and confirm the chair status before starting service.',
    ],
  },
  {
    id: 'invoices',
    title: 'Invoices & Payouts',
    description:
      'Configure card settlements, refunds, and automated daily close summaries.',
    Icon: BanknoteIcon,
    steps: [
      'Open Invoices or Payments to review settled tickets, deposits, and balances.',
      'Select any completed invoice to issue a partial or full refund note.',
      'Visit Reports at the end of the day to export your daily close summary.',
    ],
  },
  {
    id: 'staff',
    title: 'Staff & Permissions',
    description:
      'Set stylist commission splits, shift schedules, and front-desk role access.',
    Icon: IdBadgeIcon,
    steps: [
      'Go to Staff in the sidebar and choose a team member to edit their profile.',
      'Update shift days, active service categories, and commission percentage.',
      'Assign the appropriate role (Admin, Receptionist, or Stylist) to control menu access.',
    ],
  },
]

const FAQS = [
  {
    question: 'How do I reassign an appointment to another stylist?',
    answer:
      'Open the booking from Appointments or the Receptionist queue, select the stylist field, and save to notify the client automatically.',
  },
  {
    question: 'Where can I export monthly tax and commission reports?',
    answer:
      'Navigate to Reports and click Export CSV next to Monthly Revenue Close or Staff Commission Ledger.',
  },
  {
    question: 'How do I enable SMS reminders for upcoming visits?',
    answer:
      'Go to Settings, open the Notifications section, and toggle 24-hour SMS appointment reminders.',
  },
]

export default function Help() {
  const [selectedGuide, setSelectedGuide] = useState(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const openContactModal = () => {
    setSubject('')
    setMessage('')
    setSubmitted(false)
    setShowContactModal(true)
  }

  const handleSubmitSupport = (e) => {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="p-6 sm:p-7">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1F1D1B]">
            Help &amp; Support
          </h1>
          <p className="mt-1 text-sm text-[#6E6964]">
            Guides, keyboard shortcuts, and direct studio support
          </p>
        </div>

        <button
          type="button"
          onClick={openContactModal}
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#83572B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#6E4822] cursor-pointer"
        >
          <MessageSquareIcon className="h-4 w-4" />
          <span>Contact support</span>
        </button>
      </div>

      {/* Guide Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {GUIDE_CARDS.map(({ id, title, description, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setSelectedGuide({ title, description, steps: GUIDE_CARDS.find((g) => g.id === id).steps })}
            className="rounded-xl border border-[#E5E0DB] bg-white p-5 text-left transition-colors hover:border-[#C9B6A5] sm:p-6 cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5EFE9] text-[#83572B]">
              <Icon className="h-5 w-5" />
            </div>

            <h2 className="mt-4 text-base font-semibold text-[#1F1D1B]">
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6E6964]">
              {description}
            </p>
          </button>
        ))}
      </div>

      {/* Frequently Asked Questions */}
      <section className="mt-5 rounded-2xl border border-[#E5E0DB] bg-white p-6">
        <h2 className="text-base font-medium text-[#1F1D1B]">
          Frequently Asked Questions
        </h2>

        <div className="mt-5 divide-y divide-[#ECE7E2]">
          {FAQS.map((item) => (
            <div key={item.question} className="py-4 first:pt-1 last:pb-1">
              <h3 className="text-sm font-semibold text-[#1F1D1B]">
                {item.question}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6E6964]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Guide Modal */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E5E0DB] bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[#1F1D1B]">
              {selectedGuide.title}
            </h3>
            <p className="mt-1 text-sm text-[#6E6964]">
              {selectedGuide.description}
            </p>

            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#1F1D1B]">
              {selectedGuide.steps.map((stepText) => (
                <li key={stepText} className="leading-relaxed">
                  {stepText}
                </li>
              ))}
            </ol>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="rounded-lg bg-[#83572B] px-4 py-2 text-sm font-medium text-white hover:bg-[#6E4822] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Support Modal */}
      {showContactModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          onClick={() => setShowContactModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E5E0DB] bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[#1F1D1B]">
              Contact Support
            </h3>
            <p className="mt-1 text-sm text-[#6E6964]">
              Send a message to the Belle Salon Studio support team.
            </p>

            {submitted ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-[#E5D7CE] bg-[#F6EFEA] p-4 text-sm text-[#1F1D1B]">
                  Request received. Our team will reply to your studio email
                  shortly.
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="rounded-lg bg-[#83572B] px-4 py-2 text-sm font-medium text-white hover:bg-[#6E4822] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitSupport} className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="support-subject"
                    className="block text-xs font-semibold text-[#1F1D1B]"
                  >
                    Subject
                  </label>
                  <input
                    id="support-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Question about commission report"
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0DB] px-3 py-2 text-sm text-[#1F1D1B] focus:border-[#83572B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-message"
                    className="block text-xs font-semibold text-[#1F1D1B]"
                  >
                    Message
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe how we can help..."
                    className="mt-1.5 w-full rounded-lg border border-[#E5E0DB] px-3 py-2 text-sm text-[#1F1D1B] focus:border-[#83572B] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="rounded-lg border border-[#E5E0DB] bg-white px-4 py-2 text-sm font-medium text-[#1F1D1B] hover:bg-[#FAF8F6] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#83572B] px-4 py-2 text-sm font-medium text-white hover:bg-[#6E4822] cursor-pointer"
                  >
                    Send message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}