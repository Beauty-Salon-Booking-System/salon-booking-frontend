import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

export default function ReviewConfirmStep({
  selectedServices = [],
  selectedStylist,
  selectedDate,
  selectedTime,
  totalDuration = 0,
  subtotal = 0,
  taxAmount = 0,
  totalPrice = 0,
  customerName,
  onChangeName,
  customerEmail,
  onChangeEmail,
  notes,
  onChangeNotes,
  isSubmitting = false,
  onBack,
  onSubmit,
}) {
  const firstService = selectedServices[0];

  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* Left Column: Appointment Card, Your Details, Policy */}
      <div className="lg:col-span-8 space-y-6">
        {/* Your Appointment Card */}
        <div className="rounded-2xl bg-white border border-[#EDE7DF] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            {firstService?.image && (
              <img
                src={firstService.image}
                alt={firstService.title}
                className="w-full sm:w-44 h-36 rounded-xl object-cover bg-[#F2ECE4] shrink-0"
              />
            )}

            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A9188] font-medium">
                Your appointment
              </p>

              {selectedServices.length === 1 ? (
                <>
                  <h2 className="mt-1 font-serif text-2xl text-[#232028] font-normal">
                    {firstService.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#8C837A]">
                    {firstService.description} &middot; {firstService.duration}{' '}
                    minutes
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-1 font-serif text-2xl text-[#232028] font-normal">
                    {selectedServices.length} selected services
                  </h2>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#5A524C]">
                    {selectedServices.map((s) => (
                      <li key={s.id}>
                        &bull; {s.title} ({s.duration} min &middot; ${s.price})
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-xs text-[#8C837A]">
                    Total duration: {totalDuration} minutes
                  </p>
                </>
              )}

              {/* Stylist Row */}
              <div className="mt-4 flex items-center gap-2.5">
                {selectedStylist?.avatar ? (
                  <img
                    src={selectedStylist.avatar}
                    alt={selectedStylist.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#EDE7DF] bg-[#F2ECE4] shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#F2ECE4] flex items-center justify-center text-xs font-semibold text-[#5A524C] shrink-0">
                    {selectedStylist?.name?.charAt(0) || 'S'}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#232028] truncate">
                    {selectedStylist?.id === 'any' && selectedServices.length > 1
                      ? 'Assigned Salon Team'
                      : selectedStylist?.name}
                  </p>
                  <p className="text-[11px] text-[#8C837A] truncate">
                    {selectedStylist?.role}
                  </p>
                </div>
              </div>

              {/* Date, Time & Location */}
              <div className="mt-4 pt-3 border-t border-[#F2ECE4]">
                <p className="text-xs font-semibold text-[#232028]">
                  {selectedDate}
                </p>
                <p className="mt-0.5 text-[11px] text-[#8C837A]">
                  {selectedTime} ({totalDuration} min) &middot; Belly, Riverside
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Your Details Card */}
        <div className="rounded-2xl bg-white border border-[#EDE7DF] p-6 shadow-xs space-y-4">
          <h3 className="font-serif text-lg text-[#232028] font-normal">
            Your details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="review-name"
                className="block text-[11px] text-[#8C837A] mb-1.5"
              >
                Full name
              </label>
              <input
                id="review-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => onChangeName(e.target.value)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2.5 text-xs text-[#232028] focus:outline-none focus:border-[#232028]"
              />
            </div>

            <div>
              <label
                htmlFor="review-email"
                className="block text-[11px] text-[#8C837A] mb-1.5"
              >
                Email address
              </label>
              <input
                id="review-email"
                type="email"
                required
                placeholder="julia.morgan@email.com"
                value={customerEmail}
                onChange={(e) => onChangeEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2.5 text-xs text-[#232028] focus:outline-none focus:border-[#232028]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="review-notes"
              className="block text-[11px] text-[#8C837A] mb-1.5"
            >
              Anything we should know? (optional)
            </label>
            <textarea
              id="review-notes"
              rows="3"
              placeholder="I'd love a soft, face-framing shape."
              value={notes}
              onChange={(e) => onChangeNotes(e.target.value)}
              className="w-full rounded-xl border border-[#E5DDD3] bg-white px-3.5 py-2.5 text-xs text-[#232028] focus:outline-none focus:border-[#232028]"
            />
          </div>
        </div>

        {/* Flexibility Policy Note */}
        <div className="rounded-2xl bg-[#F4ECE8] p-5">
          <h4 className="text-xs font-semibold text-[#232028]">
            A little flexibility, a little courtesy.
          </h4>
          <p className="mt-1 text-xs text-[#7A7068]">
            Reschedule or cancel free up to 2 hours before your scheduled visit
            on {selectedDate}.
          </p>
        </div>
      </div>

      {/* Right Column: Your Booking Summary + Back Button */}
      <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
        <div className="rounded-2xl bg-white border border-[#EDE7DF] p-6 shadow-xs">
          <h3 className="font-serif text-xl text-[#232028] font-normal">
            Your booking summary
          </h3>

          <div className="mt-5 pb-4 border-b border-[#EDE7DF] space-y-2.5 text-xs">
            {selectedServices.map((service) => (
              <div
                key={service.id}
                className="flex justify-between text-[#5A524C]"
              >
                <span>{service.title}</span>
                <span className="font-medium text-[#232028]">
                  ${Number(service.price).toFixed(2)}
                </span>
              </div>
            ))}

            <div className="flex justify-between text-[#8C837A]">
              <span>Tax (5%)</span>
              <span>${Number(taxAmount).toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-sm font-medium text-[#232028]">Total</span>
            <span className="text-2xl font-semibold text-[#232028]">
              ${Number(totalPrice).toFixed(2)}
            </span>
          </div>

          <div className="mt-4">
            <span className="inline-block rounded-md bg-[#EBF3EE] px-2.5 py-1 text-[11px] font-medium text-[#3B6E4C]">
              Pay at the salon
            </span>
            <p className="mt-2 text-[11px] text-[#9A9188]">
              No payment is required to reserve your visit.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#232028] px-4 py-3 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <span>
              {isSubmitting ? 'Saving appointment...' : 'Confirm appointment'}
            </span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </button>

          <p className="mt-3 text-center text-[10px] text-[#9A9188]">
            By confirming, you agree to our booking and cancellation policy.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD3] bg-white px-4 py-2.5 text-xs font-medium text-[#232028] hover:bg-[#F2ECE4] transition-colors cursor-pointer"
        >
          <FiArrowLeft className="w-3.5 h-3.5" />
          <span>Back to stylist &amp; time</span>
        </button>
      </aside>
    </form>
  );
}