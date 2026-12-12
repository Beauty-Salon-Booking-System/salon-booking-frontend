import { useState, useEffect } from 'react';
import {
  FiBell,
  FiChevronDown,
  FiCheck,
  FiArrowRight,
  FiArrowUpRight,
  FiX,
} from 'react-icons/fi';
import StylistTimeStep, { STYLISTS } from './StylistTimeStep.jsx';
import ReviewConfirmStep from './ReviewConfirmStep.jsx';

const CATEGORIES = ['All services', 'Hair', 'Skin & facial', 'Nails', 'Wellness'];

const SERVICES = [
  {
    id: 1,
    title: 'Signature haircut',
    description: 'A fresh shape, beautifully you.',
    category: 'Hair',
    duration: 60,
    price: 50,
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Radiance facial',
    description: 'Restore your natural, healthy glow.',
    category: 'Skin & facial',
    duration: 60,
    price: 75,
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Classic manicure',
    description: 'A little polish. A lovely finish.',
    category: 'Nails',
    duration: 45,
    price: 35,
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Balayage & gloss',
    description: 'Lived-in color, luminous dimension.',
    category: 'Hair',
    duration: 120,
    price: 150,
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Relaxation massage',
    description: 'Unwind, exhale, and reset.',
    category: 'Wellness',
    duration: 60,
    price: 85,
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Brow sculpt & tint',
    description: 'Thoughtfully defined, naturally you.',
    category: 'Skin & facial',
    duration: 30,
    price: 30,
    image:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80',
  },
];

const TAX_RATE = 0.05;

export default function BookVisit({ onNextStep }) {
  const [activeTab, setActiveTab] = useState('Book a visit');
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All services');

  // Multi-select services & booking state
  const [selectedServiceIds, setSelectedServiceIds] = useState([1]);
  const [selectedStylistId, setSelectedStylistId] = useState('any');
  const [selectedDate, setSelectedDate] = useState('2026-12-12');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [customerName, setCustomerName] = useState('Julia Morgan');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Local confirmed bookings state
  const [confirmedBookings, setConfirmedBookings] = useState([]);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const toggleService = (id) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredServices =
    selectedCategory === 'All services'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  const selectedServices = SERVICES.filter((s) =>
    selectedServiceIds.includes(s.id)
  );
  const selectedStylist = STYLISTS.find((st) => st.id === selectedStylistId);

  useEffect(() => {
    if (selectedStylistId === 'any') return;
    const stylistObj = STYLISTS.find((st) => st.id === selectedStylistId);
    const stillCoversAll =
      stylistObj &&
      selectedServiceIds.every((id) => stylistObj.serviceIds.includes(id));

    if (!stillCoversAll) {
      setSelectedStylistId('any');
    }
  }, [selectedServiceIds, selectedStylistId]);

  const subtotal = selectedServices.reduce((sum, s) => sum + Number(s.price), 0);
  const taxAmount = Number((subtotal * TAX_RATE).toFixed(2));
  const totalPrice = Number((subtotal + taxAmount).toFixed(2));
  const totalDuration = selectedServices.reduce(
    (sum, s) => sum + Number(s.duration),
    0
  );

  const handleConfirmBooking = (e) => {
    e.preventDefault();

    const newBooking = {
      id: Date.now(),
      services: selectedServices,
      serviceIds: selectedServiceIds,
      stylistId: selectedStylistId,
      stylistName: selectedStylist?.name,
      date: selectedDate,
      time: selectedTime,
      customerName,
      customerEmail,
      notes,
      totalDuration,
      subtotal,
      taxAmount,
      totalPrice,
      paymentMethod: 'Pay at the salon',
      status: 'Confirmed',
    };

    setConfirmedBookings((prev) => [newBooking, ...prev]);
    setIsConfirmed(true);
    if (onNextStep) onNextStep(newBooking);
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setStep(1);
    setSelectedServiceIds([1]);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#232028] flex flex-col justify-between font-sans">
      <div>
        {/* Top Navigation */}
        <header className="border-b border-[#EDE7DF] bg-[#FAF7F2]/90 backdrop-blur-sm sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl tracking-tight text-[#232028]">
                Belly
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#9A9188] font-medium">
                Salon &amp; Wellness
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm">
              {['Book a visit', 'My appointments', 'Our salon'].map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative py-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#232028] font-medium'
                        : 'text-[#8C837A] hover:text-[#232028]'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#232028] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <button
                type="button"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2ECE4] text-xs font-medium text-[#5A524C] hover:bg-[#E8E0D5] transition-colors cursor-pointer"
              >
                <span>Customer</span>
                <FiChevronDown className="w-3.5 h-3.5 text-[#8C837A]" />
              </button>

              <button
                type="button"
                aria-label="Notifications"
                className="p-2 rounded-full text-[#5A524C] hover:bg-[#F2ECE4] transition-colors cursor-pointer"
              >
                <FiBell className="w-4 h-4" />
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#232028] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                  alt="Julia"
                  className="w-7 h-7 rounded-full object-cover border border-[#E5DDD3]"
                />
                <span>Julia</span>
                <FiChevronDown className="w-3.5 h-3.5 text-[#8C837A]" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 sm:px-10 pt-10 pb-16">
          {/* Hero Heading */}
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A9188] font-medium">
              {step === 3 ? 'Almost yours' : 'Your moment of care'}
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-[42px] leading-tight text-[#232028] font-normal">
              {step === 3
                ? 'Make time for yourself.'
                : 'A little time, just for you.'}
            </h1>
            <p className="mt-2.5 text-sm text-[#8C837A]">
              {step === 3
                ? 'One last look at the details, then leave the rest to us.'
                : 'Discover your next feel-good ritual. Choose one or more services for your visit.'}
            </p>
          </div>

          {/* 3-Step Progress Bar */}
          <div className="mt-9 pb-5 border-b border-[#EDE7DF] grid grid-cols-3 gap-4 text-xs">
            <button
              type="button"
              disabled={isConfirmed}
              onClick={() => setStep(1)}
              className={`flex items-center gap-3 text-left transition-colors cursor-pointer disabled:cursor-default ${
                step === 1
                  ? 'font-medium text-[#232028]'
                  : step > 1
                  ? 'text-[#5A524C] hover:text-[#232028]'
                  : 'text-[#B3AAA0]'
              }`}
            >
              <span className="text-[#8C837A]">
                {step > 1 ? (
                  <FiCheck className="w-3.5 h-3.5 inline text-[#232028]" />
                ) : (
                  '01'
                )}
              </span>
              <span>Select a service</span>
            </button>

            <button
              type="button"
              disabled={selectedServices.length === 0 || isConfirmed}
              onClick={() => setStep(2)}
              className={`flex items-center gap-3 text-left transition-colors cursor-pointer disabled:cursor-not-allowed ${
                step === 2
                  ? 'font-medium text-[#232028]'
                  : step > 2
                  ? 'text-[#5A524C] hover:text-[#232028]'
                  : 'text-[#B3AAA0]'
              }`}
            >
              <span className="text-[#8C837A]">
                {step > 2 ? (
                  <FiCheck className="w-3.5 h-3.5 inline text-[#232028]" />
                ) : (
                  '02'
                )}
              </span>
              <span>Stylist &amp; time</span>
            </button>

            <button
              type="button"
              disabled={
                selectedServices.length === 0 ||
                !selectedDate ||
                !selectedTime ||
                isConfirmed
              }
              onClick={() => setStep(3)}
              className={`flex items-center gap-3 text-left transition-colors cursor-pointer disabled:cursor-not-allowed ${
                step === 3 ? 'font-medium text-[#232028]' : 'text-[#B3AAA0]'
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
                Appointment confirmed
              </span>
              <h2 className="mt-3 font-serif text-2xl text-[#232028] font-normal">
                We look forward to seeing you, {customerName}.
              </h2>
              <p className="mt-1.5 text-xs text-[#8C837A]">
                {selectedStylist?.name} &middot; {selectedDate} at {selectedTime}{' '}
                &middot; {totalDuration} min total
              </p>

              <div className="mt-5 pt-4 border-t border-[#EDE7DF] space-y-2 text-xs text-[#5A524C]">
                {selectedServices.map((s) => (
                  <div key={s.id} className="flex justify-between">
                    <span>
                      {s.title} ({s.duration} min)
                    </span>
                    <span className="font-medium text-[#232028]">
                      ${Number(s.price).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between text-[#8C837A]">
                  <span>Tax (5%)</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-[#EDE7DF] flex justify-between text-sm font-semibold text-[#232028]">
                  <span>Total (Pay at the salon)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#232028] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#35313C] transition-colors cursor-pointer"
              >
                Book another visit
              </button>
            </div>
          ) : step === 3 ? (
            <div className="mt-8">
              <ReviewConfirmStep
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
                notes={notes}
                onChangeNotes={setNotes}
                onBack={() => setStep(2)}
                onSubmit={handleConfirmBooking}
              />
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column */}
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
                            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                              active
                                ? 'bg-[#232028] text-white shadow-xs'
                                : 'bg-white text-[#5A524C] border border-[#EDE7DF] hover:border-[#D6CEC3]'
                            }`}
                          >
                            {category}
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-5 text-xs text-[#9A9188]">
                      {filteredServices.length}{' '}
                      {filteredServices.length === 1 ? 'service' : 'services'}{' '}
                      curated for you
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                      {filteredServices.map((service) => {
                        const isSelected = selectedServiceIds.includes(
                          service.id
                        );
                        return (
                          <div
                            key={service.id}
                            onClick={() => toggleService(service.id)}
                            className={`group rounded-2xl bg-white p-3 transition-all cursor-pointer border ${
                              isSelected
                                ? 'border-[#232028]/30 shadow-md'
                                : 'border-[#EDE7DF] hover:border-[#D6CEC3] hover:shadow-sm'
                            }`}
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2ECE4]">
                              <img
                                src={service.image}
                                alt={service.title}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              {isSelected && (
                                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#232028] shadow-xs">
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

                              <div className="mt-4 pt-2 flex items-center justify-between">
                                <span className="text-xs text-[#6E655E]">
                                  {service.duration} min &middot;{' '}
                                  <strong className="font-semibold text-[#232028]">
                                    ${service.price}
                                  </strong>
                                </span>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleService(service.id);
                                  }}
                                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#EFEAE3] text-[#232028]'
                                      : 'bg-white text-[#232028] border border-[#E5DDD3] hover:bg-[#FAF7F2]'
                                  }`}
                                >
                                  {isSelected ? 'Selected' : 'Select'}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <StylistTimeStep
                    selectedServiceIds={selectedServiceIds}
                    totalDuration={totalDuration}
                    selectedStylistId={selectedStylistId}
                    onSelectStylist={setSelectedStylistId}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    selectedTime={selectedTime}
                    onSelectTime={setSelectedTime}
                    onBack={() => setStep(1)}
                    onNext={() => setStep(3)}
                  />
                )}
              </div>

              {/* Right Column: Your Visit Summary & Policy */}
              <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
                <div className="rounded-2xl bg-white border border-[#EDE7DF] p-6 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl text-[#232028] font-normal">
                      Your visit
                    </h2>
                    {selectedServices.length > 0 && (
                      <span className="text-xs text-[#9A9188]">
                        {selectedServices.length}{' '}
                        {selectedServices.length === 1 ? 'service' : 'services'}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#9A9188]">
                    A well-deserved pause starts here.
                  </p>

                  {selectedServices.length > 0 ? (
                    <>
                      <div className="mt-5 pb-5 border-b border-[#EDE7DF] space-y-3.5">
                        {selectedServices.map((service) => (
                          <div
                            key={service.id}
                            className="flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={service.image}
                                alt={service.title}
                                className="w-11 h-11 rounded-xl object-cover bg-[#F2ECE4] shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#232028] truncate">
                                  {service.title}
                                </p>
                                <p className="text-xs text-[#9A9188] mt-0.5">
                                  {service.duration} min &middot; ${service.price}
                                </p>
                              </div>
                            </div>

                            {step === 1 && (
                              <button
                                type="button"
                                onClick={() => toggleService(service.id)}
                                aria-label={`Remove ${service.title}`}
                                className="p-1.5 rounded-lg text-[#9A9188] hover:text-[#232028] hover:bg-[#FAF7F2] transition-colors cursor-pointer shrink-0"
                              >
                                <FiX className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      {step >= 2 && (
                        <div className="mt-4 pb-4 border-b border-[#EDE7DF] space-y-1.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-[#9A9188]">Specialist</span>
                            <span className="font-medium text-[#232028]">
                              {selectedStylist?.name}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#9A9188]">Date &amp; time</span>
                            <span className="font-medium text-[#232028]">
                              {selectedDate} &middot; {selectedTime}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="mt-5">
                        <div className="flex items-baseline justify-between">
                          <p className="text-2xl font-semibold text-[#232028]">
                            ${subtotal.toFixed(2)}
                          </p>
                          <span className="text-xs font-medium text-[#6E655E]">
                            {totalDuration} min total
                          </span>
                        </div>
                        <p className="text-xs text-[#9A9188] mt-1">
                          Stylist &amp; time selected next
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="mt-5 text-xs text-[#9A9188]">
                      Choose one or more services on the left to begin your
                      booking.
                    </p>
                  )}

                  {step === 1 && (
                    <button
                      type="button"
                      disabled={selectedServices.length === 0}
                      onClick={() => setStep(2)}
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#232028] px-4 py-3 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <span>Choose stylist &amp; time</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {step === 2 && (
                    <button
                      type="button"
                      disabled={
                        !selectedStylistId || !selectedDate || !selectedTime
                      }
                      onClick={() => setStep(3)}
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#232028] px-4 py-3 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <span>Review booking</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Cancellation Note */}
                <div className="rounded-2xl bg-[#F4ECE8] p-5">
                  <h3 className="text-xs font-semibold text-[#232028]">
                    Beautifully flexible
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7A7068]">
                    Plans change. Reschedule or cancel free up to 2 hours before
                    your visit.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#EDE7DF] py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9A9188]">
          <p>Thoughtful care. Expert hands. A beautiful you.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 hover:text-[#232028] transition-colors"
          >
            <span>Need a hand? Contact the salon</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}