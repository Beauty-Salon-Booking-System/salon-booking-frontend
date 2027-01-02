/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect } from 'react';
import {
  FiCheck,
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiRefreshCw,
  FiUsers,
  FiStar,
} from 'react-icons/fi';

const ALL_SERVICE_IDS = [1, 2, 3, 4, 5, 6];

const BASE_STYLISTS = [
  {
    id: 'any',
    name: 'Any available stylist',
    role: 'Fastest availability',
    avatar: null,
    anchorIds: ALL_SERVICE_IDS,
  },
  {
    id: 'sophie',
    name: 'Sophie Bennett',
    role: 'Hair specialist',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    anchorIds: [1, 4],
  },
  {
    id: 'emma',
    name: 'Emma',
    role: 'Color expert',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    anchorIds: [4],
  },
  {
    id: 'mia',
    name: 'Mia',
    role: 'Hair specialist',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    anchorIds: [1],
  },
  {
    id: 'olivia',
    name: 'Olivia',
    role: 'Curl & brow specialist',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    anchorIds: [1, 6],
  },
  {
    id: 'chloe',
    name: 'Chloe',
    role: 'Esthetician & facial specialist',
    avatar:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80',
    anchorIds: [2],
  },
  {
    id: 'lina',
    name: 'Lina',
    role: 'Nail & wellness specialist',
    avatar:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=200&q=80',
    anchorIds: [3, 5],
  },
];

function generateStylistsWithRealisticSkills() {
  return BASE_STYLISTS.map((stylist) => {
    if (stylist.id === 'any') {
      return { ...stylist, serviceIds: [...ALL_SERVICE_IDS] };
    }
    const extrasPool = ALL_SERVICE_IDS.filter(
      (id) => !stylist.anchorIds.includes(id)
    );
    const extraCount = Math.floor(Math.random() * 3);
    const shuffledExtras = [...extrasPool]
      .sort(() => Math.random() - 0.5)
      .slice(0, extraCount);
    const serviceIds = [
      ...new Set([...stylist.anchorIds, ...shuffledExtras]),
    ].sort((a, b) => a - b);
    return { ...stylist, serviceIds };
  });
}

export const STYLISTS = generateStylistsWithRealisticSkills();

const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

const CLOSING_MINUTES = 19 * 60; // 7:00 PM

export function parseSlotToMinutes(slot) {
  if (!slot) return 0;
  const [timePart, meridiem] = slot.split(' ');
  let [hours, minutes] = timePart.split(':').map(Number);
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function formatMinutesToTime(totalMinutes) {
  const normalized = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const meridiem = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${String(hours12).padStart(2, '0')}:${String(mins).padStart(
    2,
    '0'
  )} ${meridiem}`;
}

export function getEndTimeLabel(startTime, durationMinutes) {
  if (!startTime) return '';
  const startMins = parseSlotToMinutes(startTime);
  return formatMinutesToTime(startMins + Number(durationMinutes || 0));
}

export default function StylistTimeStep({
  selectedServices = [],
  selectedServiceIds = [],
  totalDuration = 0,
  selectedStylistId,
  onSelectStylist,
  serviceAssignments = {},
  onChangeServiceAssignment,
  selectedDate,
  onSelectDate,
  selectedTime,
  onSelectTime,
  onBack,
  onNext,
}) {
  const [stylists, setStylists] = useState(STYLISTS);

  const getMatchedCount = (stylist) => {
    if (stylist.id === 'any') return selectedServiceIds.length;
    return selectedServiceIds.filter((id) => stylist.serviceIds.includes(id))
      .length;
  };

  const canStylistDoAllServices = (stylist) => {
    if (stylist.id === 'any') return true;
    return (
      selectedServiceIds.length > 0 &&
      selectedServiceIds.every((id) => stylist.serviceIds.includes(id))
    );
  };

  const fullMatchCount = stylists.filter(
    (s) => s.id !== 'any' && canStylistDoAllServices(s)
  ).length;

  const isSplitTeamMode =
    selectedStylistId === 'any' && selectedServices.length > 1;

  useEffect(() => {
    if (!onChangeServiceAssignment) return;
    selectedServices.forEach((service) => {
      const currentAssignedId = serviceAssignments[service.id];
      const eligibleForService = stylists.filter(
        (s) => s.id !== 'any' && s.serviceIds.includes(service.id)
      );
      const isCurrentStillValid = eligibleForService.some(
        (s) => s.id === currentAssignedId
      );
      if (!isCurrentStillValid && eligibleForService.length > 0) {
        onChangeServiceAssignment(service.id, eligibleForService[0].id);
      }
    });
  }, [stylists, selectedServices, serviceAssignments, onChangeServiceAssignment]);

  const handleShuffle = () => {
    const updated = generateStylistsWithRealisticSkills();
    setStylists(updated);

    if (selectedStylistId && selectedStylistId !== 'any') {
      const current = updated.find((s) => s.id === selectedStylistId);
      const stillValid =
        current &&
        selectedServiceIds.every((id) => current.serviceIds.includes(id));
      if (!stillValid) {
        onSelectStylist('any');
      }
    }
  };

  const endTimeLabel = getEndTimeLabel(selectedTime, totalDuration);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A9188] font-medium">
            Step 02
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[#232028] font-normal">
            Choose your stylist &amp; time
          </h2>
          <p className="mt-1 text-xs text-[#8C837A]">
            {fullMatchCount > 0
              ? `${fullMatchCount} ${
                  fullMatchCount === 1
                    ? 'specialist offers'
                    : 'specialists offer'
                } all ${selectedServiceIds.length} selected ${
                  selectedServiceIds.length === 1 ? 'service' : 'services'
                } (${totalDuration} min total).`
              : `No single specialist covers all ${selectedServiceIds.length} services (${totalDuration} min total) — "Any available team" coordinates specialists for each service.`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD3] bg-white px-3 py-1.5 text-xs font-medium text-[#5A524C] hover:bg-[#F2ECE4] transition-colors cursor-pointer"
        >
          <FiRefreshCw className="w-3.5 h-3.5" />
          <span>Randomize skills</span>
        </button>
      </div>

      {/* Stylist Cards with Figma Avatars */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A524C] mb-3">
          Specialist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {stylists.map((stylist) => {
            const matchedCount = getMatchedCount(stylist);
            const fullMatch = canStylistDoAllServices(stylist);
            const isSelected = selectedStylistId === stylist.id;
            const displayName =
              stylist.id === 'any' &&
              fullMatchCount === 0 &&
              selectedServices.length > 1
                ? 'Any available team'
                : stylist.name;

            return (
              <button
                key={stylist.id}
                type="button"
                disabled={!fullMatch}
                onClick={() => onSelectStylist(stylist.id)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  !fullMatch
                    ? 'bg-[#F5F1EC]/70 border-[#EDE7DF] opacity-55 cursor-not-allowed'
                    : isSelected
                    ? 'bg-white border-[#232028] shadow-sm cursor-pointer'
                    : 'bg-white border-[#EDE7DF] hover:border-[#D6CEC3] cursor-pointer'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    {stylist.avatar ? (
                      <img
                        src={stylist.avatar}
                        alt={stylist.name}
                        className="w-11 h-11 rounded-full object-cover border border-[#EDE7DF] bg-[#F2ECE4] shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-[#F4ECE8] border border-[#E8DDD6] flex items-center justify-center text-[#5A524C] shrink-0">
                        <FiStar className="w-4 h-4" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#232028] truncate">
                        {displayName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#8C837A] truncate">
                        {stylist.role}
                      </p>
                    </div>
                  </div>

                  {isSelected && fullMatch && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#232028] px-2 py-0.5 text-[10px] font-medium text-white shrink-0">
                      <FiCheck className="w-3 h-3" />
                      Selected
                    </span>
                  )}
                </div>

                <p className="mt-3.5 pt-2.5 border-t border-[#F5F1EC] text-[11px] font-medium text-[#6E655E]">
                  {stylist.id === 'any'
                    ? fullMatchCount === 0 && selectedServices.length > 1
                      ? 'Multi-specialist team assignment'
                      : isSelected
                      ? 'Chosen for your visit'
                      : 'Covers all selected services'
                    : fullMatch
                    ? isSelected
                      ? 'Chosen for your visit'
                      : `Covers all ${selectedServiceIds.length} services`
                    : `Covers ${matchedCount} of ${selectedServiceIds.length} services`}
                </p>
              </button>
            );
          })}
        </div>

        {/* Per-Service Specialist Assignment when Team / Any is selected */}
        {isSplitTeamMode && (
          <div className="mt-4 rounded-2xl bg-[#F4ECE8]/70 border border-[#E8DDD6] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#232028]">
                <FiUsers className="w-3.5 h-3.5 text-[#6E655E]" />
                <span>Specialist per service</span>
              </span>
              <span className="text-[11px] text-[#7A7068]">
                Auto-matched &middot; customize if you prefer
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {selectedServices.map((service) => {
                const eligibleStylists = stylists.filter(
                  (s) => s.id !== 'any' && s.serviceIds.includes(service.id)
                );
                const assignedId =
                  serviceAssignments[service.id] || eligibleStylists[0]?.id || '';

                return (
                  <div
                    key={service.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#EDE7DF] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#232028] truncate">
                        {service.title}
                      </p>
                      <p className="text-[11px] text-[#9A9188]">
                        {service.duration} min
                      </p>
                    </div>

                    <select
                      value={assignedId}
                      onChange={(e) =>
                        onChangeServiceAssignment &&
                        onChangeServiceAssignment(service.id, e.target.value)
                      }
                      className="rounded-lg border border-[#E5DDD3] bg-[#FAF7F2] px-2.5 py-1.5 text-xs text-[#232028] focus:outline-none focus:border-[#232028] cursor-pointer"
                    >
                      {eligibleStylists.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.name}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Date & Time Slots */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-5 rounded-2xl bg-white border border-[#EDE7DF] p-5">
          <label
            htmlFor="booking-date"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#232028]"
          >
            <FiCalendar className="w-3.5 h-3.5 text-[#8C837A]" />
            <span>Preferred date</span>
          </label>
          <input
            id="booking-date"
            type="date"
            value={selectedDate}
            onChange={(e) => onSelectDate(e.target.value)}
            className="mt-3 w-full rounded-xl border border-[#E5DDD3] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#232028] focus:outline-none focus:border-[#232028]"
          />
          <p className="mt-2.5 text-[11px] text-[#9A9188]">
            Salon hours: 9:00 AM – 7:00 PM
          </p>
        </div>

        <div className="md:col-span-7 rounded-2xl bg-white border border-[#EDE7DF] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#232028]">
              <FiClock className="w-3.5 h-3.5 text-[#8C837A]" />
              <span>Available times</span>
            </span>
            <span className="text-[11px] font-medium text-[#6E655E]">
              {selectedTime
                ? `${selectedTime} – ${endTimeLabel} (${totalDuration} min)`
                : `Needs ${totalDuration} min`}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {TIME_SLOTS.map((slot) => {
              const slotStart = parseSlotToMinutes(slot);
              const fitsBeforeClose =
                slotStart + totalDuration <= CLOSING_MINUTES;
              const isSelected = selectedTime === slot;

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={!fitsBeforeClose}
                  title={
                    fitsBeforeClose
                      ? `${slot} – ${getEndTimeLabel(slot, totalDuration)}`
                      : 'Exceeds 7:00 PM closing time'
                  }
                  onClick={() => onSelectTime(slot)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                    !fitsBeforeClose
                      ? 'bg-[#F5F1EC] text-[#B3AAA0] border border-[#EDE7DF] opacity-55 cursor-not-allowed'
                      : isSelected
                      ? 'bg-[#232028] text-white shadow-xs cursor-pointer'
                      : 'bg-[#FAF7F2] text-[#5A524C] border border-[#EDE7DF] hover:border-[#D6CEC3] cursor-pointer'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step Controls */}
      <div className="pt-2 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD3] bg-white px-4 py-2.5 text-xs font-medium text-[#232028] hover:bg-[#F2ECE4] transition-colors cursor-pointer"
        >
          <FiArrowLeft className="w-3.5 h-3.5" />
          <span>Back to services</span>
        </button>

        <button
          type="button"
          disabled={!selectedStylistId || !selectedDate || !selectedTime}
          onClick={onNext}
          className="inline-flex items-center gap-2 rounded-xl bg-[#232028] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#35313C] disabled:opacity-50 transition-colors cursor-pointer"
        >
          <span>Review booking</span>
          <FiArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
