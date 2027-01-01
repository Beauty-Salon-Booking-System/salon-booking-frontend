const KPI_CARDS = [
  {
    title: "Chair Utilization",
    value: "84.2%",
    subtext: "+4.1% vs last month",
    highlight: true,
  },
  {
    title: "Avg. Ticket Value",
    value: "$114.50",
    subtext: "+$8.20 vs last month",
    highlight: true,
  },
  {
    title: "Client Retention",
    value: "78.6%",
    subtext: "90-day return rate",
    highlight: true,
  },
  {
    title: "Online Bookings",
    value: "63.0%",
    subtext: "Share of total bookings",
    highlight: false,
  },
];

const STYLISTS = [
  {
    name: "Jessica (Senior Stylist)",
    utilization: 91,
    color: "#83572B",
  },
  {
    name: "Sophia (Master Colorist)",
    utilization: 86,
    color: "#B58454",
  },
  {
    name: "Mia (Lead Esthetician)",
    utilization: 79,
    color: "#755B48",
  },
  {
    name: "Emily (Nail Artist)",
    utilization: 82,
    color: "#755B48",
  },
];

export default function Analytics() {
  return (
    <div className="p-6 sm:p-7">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1F1D1B]">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-[#6E6964]">
          Utilization, retention, and average ticket performance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPI_CARDS.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-[#E5E0DB] bg-white p-5"
          >
            <p className="text-xs font-medium text-[#6E6964]">{card.title}</p>
            <p className="mt-1.5 text-[26px] font-semibold leading-tight tracking-tight text-[#1F1D1B]">
              {card.value}
            </p>
            <p
              className={`mt-1.5 text-xs font-medium ${
                card.highlight ? "text-[#9C6A3E]" : "text-[#6E6964]"
              }`}
            >
              {card.subtext}
            </p>
          </div>
        ))}
      </div>

      {/* Stylist Utilization Breakdown */}
      <section className="mt-5 rounded-2xl border border-[#E5E0DB] bg-white p-6">
        <h2 className="text-base font-medium text-[#1F1D1B]">
          Stylist Utilization Breakdown
        </h2>

        <div className="mt-6 space-y-5">
          {STYLISTS.map((stylist) => (
            <div key={stylist.name} className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-[#1F1D1B] sm:text-sm">
                <span>{stylist.name}</span>
                <span>{stylist.utilization}%</span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3EBE4]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${stylist.utilization}%`,
                    backgroundColor: stylist.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}