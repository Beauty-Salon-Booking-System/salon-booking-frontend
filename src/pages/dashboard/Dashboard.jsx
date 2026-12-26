<<<<<<< HEAD
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// 1. Store or fetch your dashboard data here later
const statsData = [
  {
    title: "Today's Revenue",
    amount: "$0.00", // e.g. "$2,590.00"
    description: "No change yet", // e.g. "+12.5% from yesterday"
    iconType: "revenue",
  },
  {
    title: "Appointments",
    amount: "0", // e.g. "24"
    description: "0 new today", // e.g. "+8 new today"
    iconType: "appointments",
  },
  {
    title: "Total Customers",
    amount: "0", // e.g. "1,254"
    description: "0 this week", // e.g. "+25 this week"
    iconType: "customers",
  },
  {
    title: "Total Staff",
    amount: "0", // e.g. "18"
    description: "Active employees",
    iconType: "staff",
  },
];

const appointments = [
  // {
  //   time: "09:30 AM",
  //   name: "Claire Watson",
  //   service: "Hair Cut & Blow Dry",
  //   staff: "Jessica",
  //   status: "Confirmed",
  //   avatar: "CW",
  //   color: "bg-orange-100 text-orange-700",
  // },
];

const revenueData = {
  "This Week": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [], // e.g. [900, 2400, 1300, 2200, 3100, 2800, 3500] (max 4000)
  },
  "This Month": {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    values: [],
  },
  "This Year": {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    values: [],
  },
};

const servicesData = {
  "This Month": [
    // { name: "Hair Cut", amount: 320, percent: "+15%", width: "80%" },
  ],
  "This Week": [],
  "This Year": [],
};

const salesData = {
  "This Month": {
    total: "$0", // e.g. "$12,590"
    categories: [
      // { name: "Services", percent: "60%", value: 60, color: "#895a36" },
      // { name: "Products", percent: "25%", value: 25, color: "#bd895e" },
      // { name: "Packages", percent: "10%", value: 10, color: "#725b4d" },
      // { name: "Memberships", percent: "5%", value: 5, color: "#f3e7e4" },
    ],
  },
  "This Week": { total: "$0", categories: [] },
  "This Year": { total: "$0", categories: [] },
};

function StatIcon({ type }) {
  const props = {
    className: "h-4 w-4",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "revenue") {
    return (
      <svg {...props}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  if (type === "appointments") {
    return (
      <svg {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    );
  }
  if (type === "customers") {
    return (
      <svg {...props}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  );
}

function RevenueChart({ period }) {
  const { labels, values } = revenueData[period] || { labels: [], values: [] };
  const maxVal = 4000;

  // Convert values into SVG coordinates (width: 520, top: 20, bottom: 160)
  const points = values.map((val, i) => {
    const x =
      values.length === 1 ? 260 : 15 + (i * (505 - 15)) / (values.length - 1);
    const clamped = Math.min(Math.max(val, 0), maxVal);
    const y = 160 - (clamped / maxVal) * 140;
    return { x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} 160 L ${points[0].x} 160 Z`
      : "";

  return (
    <div className="flex h-[180px] w-full gap-3 pt-3">
      <div className="flex flex-col justify-between pb-6 text-xs text-gray-500">
        <span>$4K</span>
        <span>$3K</span>
        <span>$2K</span>
        <span>$1K</span>
        <span>$0</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="relative h-[145px] w-full">
          <svg
            viewBox="0 0 520 190"
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#956037" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#956037" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[20, 55, 90, 125, 160].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="520"
                y2={y}
                stroke="#e5e2df"
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {points.length > 0 && (
              <>
                <path d={areaPath} fill="url(#revenueFill)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#956037"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            )}
          </svg>

          {/* HTML dots stay circular on all screen sizes */}
          {points.map((p, i) => (
            <span
              key={i}
              style={{
                left: `${(p.x / 520) * 100}%`,
                top: `${(p.y / 190) * 100}%`,
              }}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#956037] bg-white"
            />
          ))}

          {points.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">
              No revenue data for {period.toLowerCase()} yet.
            </div>
          )}
        </div>

        <div className="flex justify-between text-xs text-gray-600">
          {labels.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, amount, description, iconType }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
      <div>
        <p className="text-xs text-gray-600">{title}</p>
        <h2 className="mt-1 text-xl font-semibold text-gray-900">{amount}</h2>
        <p className="mt-1 text-[10px] text-[#956037]">{description}</p>
      </div>

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f6f3f1] text-[#956037]">
        <StatIcon type={iconType} />
      </div>
    </div>
  );
}

function PanelHeader({ title, value, onChange, options }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-2">
      <h3 className="text-sm font-medium text-gray-800">{title}</h3>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-[11px] text-gray-700 outline-none focus:border-[#956037]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

function Appointments() {
  const navigate = useNavigate();

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-800">
          Today's Appointments
        </h3>

        <button
          type="button"
          onClick={() => navigate("/dashboard/Appointment")}
          className="cursor-pointer text-xs text-[#956037] hover:underline"
        >
          View All
        </button>
      </div>

      <div>
        {appointments.length === 0 ? (
          <p className="py-10 text-center text-xs text-gray-400">
            No appointments scheduled for today yet.
          </p>
        ) : (
          appointments.map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-[60px_32px_minmax(0,1fr)_55px_auto] items-center gap-2 border-b border-gray-100 py-3 last:border-0"
            >
              <span className="font-mono text-[10px] text-gray-600">
                {item.time}
              </span>

              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-semibold ${item.color}`}
              >
                {item.avatar}
              </div>

              <div className="min-w-0">
                <h4 className="truncate text-xs font-semibold text-gray-800">
                  {item.name}
                </h4>
                <p className="truncate text-[10px] text-gray-500">
                  {item.service}
                </p>
              </div>

              <span className="text-right text-[11px] text-gray-600">
                {item.staff}
              </span>

              <span
                className={`whitespace-nowrap rounded-full px-2 py-1 text-[10px] ${
                  item.status === "Confirmed"
                    ? "bg-[#f5eae6] text-[#70513e]"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function TopServices({ period, setPeriod }) {
  const services = servicesData[period] || [];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <PanelHeader
        title="Top Services"
        value={period}
        onChange={setPeriod}
        options={["This Month", "This Week", "This Year"]}
      />

      {services.length === 0 ? (
        <p className="py-10 text-center text-xs text-gray-400">
          No service data for {period.toLowerCase()} yet.
        </p>
      ) : (
        <div className="space-y-4">
          {services.map((service, index) => (
            <div key={service.name}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-gray-800">
                  {service.name}
                </span>

                <div className="flex items-center gap-3">
                  <strong className="text-gray-800">{service.amount}</strong>
                  <span className="text-[10px] text-[#956037]">
                    {service.percent}
                  </span>
                </div>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-[#f3e9e6]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: service.width,
                    backgroundColor: [
                      "#895a36",
                      "#bd895e",
                      "#725b4d",
                      "#d4b6a0",
                    ][index % 4],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SalesCategory({ period, setPeriod }) {
  const currentSales = salesData[period] || { total: "$0", categories: [] };
  const { total, categories } = currentSales;

  // Build dynamic conic-gradient stops from categories
  let cumulative = 0;
  const gradientStops = categories.map((cat) => {
    const start = cumulative;
    cumulative += cat.value;
    return `${cat.color} ${start}% ${cumulative}%`;
  });

  const ringBackground =
    gradientStops.length > 0
      ? `conic-gradient(${gradientStops.join(", ")})`
      : "#f3e7e4";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <PanelHeader
        title="Sales by Category"
        value={period}
        onChange={setPeriod}
        options={["This Month", "This Week", "This Year"]}
      />

      <div className="flex flex-wrap items-center justify-around gap-5 py-1">
        <div
          className="relative flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full"
          style={{ background: ringBackground }}
        >
          <div className="flex h-[82px] w-[82px] flex-col items-center justify-center rounded-full bg-white">
            <strong className="text-sm text-gray-800">{total}</strong>
            <span className="text-[10px] text-gray-500">Total Sales</span>
          </div>
        </div>

        <div className="min-w-[145px] flex-1 space-y-3">
          {categories.length === 0 ? (
            <p className="text-xs text-gray-400">
              No category breakdown yet.
            </p>
          ) : (
            categories.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-gray-600">{category.name}</span>
                </div>

                <strong className="text-gray-800">{category.percent}</strong>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [revenuePeriod, setRevenuePeriod] = useState("This Week");
  const [servicePeriod, setServicePeriod] = useState("This Month");
  const [salesPeriod, setSalesPeriod] = useState("This Month");

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const formattedWeekday = today.toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-[1500px]">
        {/* Welcome Header */}
        <header className="mb-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 md:text-2xl">
              Hello, Admin!
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Welcome back to Belle Studio
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-right">
            <p className="text-xs font-semibold text-gray-800">
              {formattedDate}
            </p>
            <p className="text-[10px] text-gray-500">{formattedWeekday}</p>
          </div>
        </header>

        {/* Statistics */}
        <section className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              amount={stat.amount}
              description={stat.description}
              iconType={stat.iconType}
            />
          ))}
        </section>

        {/* Main Dashboard Grid */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Appointments */}
          <Appointments />

          {/* Revenue */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <PanelHeader
              title="Revenue Overview"
              value={revenuePeriod}
              onChange={setRevenuePeriod}
              options={["This Week", "This Month", "This Year"]}
            />

            <RevenueChart period={revenuePeriod} />
          </div>

          {/* Top Services */}
          <TopServices period={servicePeriod} setPeriod={setServicePeriod} />

          {/* Sales */}
          <SalesCategory period={salesPeriod} setPeriod={setSalesPeriod} />
        </section>
      </div>
    </div>
  );
=======
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// 1. Store or fetch your dashboard data here later
const statsData = [
  {
    title: "Today's Revenue",
    amount: "$0.00", // e.g. "$2,590.00"
    description: "No change yet", // e.g. "+12.5% from yesterday"
    iconType: "revenue",
  },
  {
    title: "Appointments",
    amount: "0", // e.g. "24"
    description: "0 new today", // e.g. "+8 new today"
    iconType: "appointments",
  },
  {
    title: "Total Customers",
    amount: "0", // e.g. "1,254"
    description: "0 this week", // e.g. "+25 this week"
    iconType: "customers",
  },
  {
    title: "Total Staff",
    amount: "0", // e.g. "18"
    description: "Active employees",
    iconType: "staff",
  },
];

const appointments = [
  // {
  //   time: "09:30 AM",
  //   name: "Claire Watson",
  //   service: "Hair Cut & Blow Dry",
  //   staff: "Jessica",
  //   status: "Confirmed",
  //   avatar: "CW",
  //   color: "bg-orange-100 text-orange-700",
  // },
];

const revenueData = {
  "This Week": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [], // e.g. [900, 2400, 1300, 2200, 3100, 2800, 3500] (max 4000)
  },
  "This Month": {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    values: [],
  },
  "This Year": {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    values: [],
  },
};

const servicesData = {
  "This Month": [
    // { name: "Hair Cut", amount: 320, percent: "+15%", width: "80%" },
  ],
  "This Week": [],
  "This Year": [],
};

const salesData = {
  "This Month": {
    total: "$0", // e.g. "$12,590"
    categories: [
      // { name: "Services", percent: "60%", value: 60, color: "#895a36" },
      // { name: "Products", percent: "25%", value: 25, color: "#bd895e" },
      // { name: "Packages", percent: "10%", value: 10, color: "#725b4d" },
      // { name: "Memberships", percent: "5%", value: 5, color: "#f3e7e4" },
    ],
  },
  "This Week": { total: "$0", categories: [] },
  "This Year": { total: "$0", categories: [] },
};

function StatIcon({ type }) {
  const props = {
    className: "h-4 w-4",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "revenue") {
    return (
      <svg {...props}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  if (type === "appointments") {
    return (
      <svg {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    );
  }
  if (type === "customers") {
    return (
      <svg {...props}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  );
}

function RevenueChart({ period }) {
  const { labels, values } = revenueData[period] || { labels: [], values: [] };
  const maxVal = 4000;

  // Convert values into SVG coordinates (width: 520, top: 20, bottom: 160)
  const points = values.map((val, i) => {
    const x =
      values.length === 1 ? 260 : 15 + (i * (505 - 15)) / (values.length - 1);
    const clamped = Math.min(Math.max(val, 0), maxVal);
    const y = 160 - (clamped / maxVal) * 140;
    return { x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} 160 L ${points[0].x} 160 Z`
      : "";

  return (
    <div className="flex h-[180px] w-full gap-3 pt-3">
      <div className="flex flex-col justify-between pb-6 text-xs text-stone-500">
        <span>$4K</span>
        <span>$3K</span>
        <span>$2K</span>
        <span>$1K</span>
        <span>$0</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="relative h-[145px] w-full">
          <svg
            viewBox="0 0 520 190"
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#855A33" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#855A33" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[20, 55, 90, 125, 160].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="520"
                y2={y}
                stroke="#e5e2df"
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {points.length > 0 && (
              <>
                <path d={areaPath} fill="url(#revenueFill)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#855A33"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            )}
          </svg>

          {/* HTML dots stay circular on all screen sizes */}
          {points.map((p, i) => (
            <span
              key={i}
              style={{
                left: `${(p.x / 520) * 100}%`,
                top: `${(p.y / 190) * 100}%`,
              }}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#855A33] bg-white"
            />
          ))}

          {points.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-xs sm:text-sm text-stone-400">
              No revenue data for {period.toLowerCase()} yet.
            </div>
          )}
        </div>

        <div className="flex justify-between text-xs sm:text-sm text-stone-500">
          {labels.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, amount, description, iconType }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-[15px] border border-gray-200 bg-white p-3 sm:p-5 transition hover:shadow-sm">
      <div className="min-w-0">
        <p className="text-xs sm:text-sm font-medium text-stone-500">{title}</p>
        <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-stone-900">
          {amount}
        </h2>
        <p className="mt-1 text-xs text-[#855A33]">{description}</p>
      </div>

      <div className="flex h-9 w-9 sm:h-11 sm:w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#F5EDE5] text-[#855A33]">
        <StatIcon type={iconType} />
      </div>
    </div>
  );
}

function PanelHeader({ title, value, onChange, options }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-2">
      <h3 className="text-sm sm:text-base font-semibold text-stone-900">
        {title}
      </h3>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs sm:text-sm text-stone-600 outline-none hover:bg-gray-200 focus:border-[#855A33]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

function Appointments() {
  const navigate = useNavigate();

  return (
    <div className="rounded-[12px] border border-gray-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm sm:text-base font-semibold text-stone-900">
          Today's Appointments
        </h3>

        <button
          type="button"
          onClick={() => navigate("/dashboard/Appointment")}
          className="cursor-pointer text-xs sm:text-sm font-medium text-[#855A33] hover:text-[#704927] hover:underline"
        >
          View All
        </button>
      </div>

      <div>
        {appointments.length === 0 ? (
          <p className="py-10 text-center text-xs sm:text-sm text-stone-500">
            No appointments scheduled for today yet.
          </p>
        ) : (
          appointments.map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-[64px_36px_minmax(0,1fr)_64px_auto] items-center gap-2.5 border-b border-gray-100 py-3 last:border-0"
            >
              <span className="font-mono text-xs sm:text-sm font-medium text-stone-900">
                {item.time}
              </span>

              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${item.color}`}
              >
                {item.avatar}
              </div>

              <div className="min-w-0">
                <h4 className="truncate text-xs sm:text-sm font-medium text-stone-900">
                  {item.name}
                </h4>
                <p className="truncate text-xs sm:text-sm text-stone-500">
                  {item.service}
                </p>
              </div>

              <span className="text-right text-xs sm:text-sm text-stone-500">
                {item.staff}
              </span>

              <span
                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                  item.status === "Confirmed"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function TopServices({ period, setPeriod }) {
  const services = servicesData[period] || [];

  return (
    <div className="rounded-[12px] border border-gray-200 bg-white p-4 sm:p-5">
      <PanelHeader
        title="Top Services"
        value={period}
        onChange={setPeriod}
        options={["This Month", "This Week", "This Year"]}
      />

      {services.length === 0 ? (
        <p className="py-10 text-center text-xs sm:text-sm text-stone-500">
          No service data for {period.toLowerCase()} yet.
        </p>
      ) : (
        <div className="space-y-4">
          {services.map((service, index) => (
            <div key={service.name}>
              <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-stone-900">
                  {service.name}
                </span>

                <div className="flex items-center gap-3">
                  <strong className="font-semibold text-stone-900">
                    {service.amount}
                  </strong>
                  <span className="text-xs font-medium text-[#855A33]">
                    {service.percent}
                  </span>
                </div>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-[#F5EDE5]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: service.width,
                    backgroundColor: [
                      "#855A33",
                      "#bd895e",
                      "#725b4d",
                      "#d4b6a0",
                    ][index % 4],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SalesCategory({ period, setPeriod }) {
  const currentSales = salesData[period] || { total: "$0", categories: [] };
  const { total, categories } = currentSales;

  // Build dynamic conic-gradient stops from categories
  let cumulative = 0;
  const gradientStops = categories.map((cat) => {
    const start = cumulative;
    cumulative += cat.value;
    return `${cat.color} ${start}% ${cumulative}%`;
  });

  const ringBackground =
    gradientStops.length > 0
      ? `conic-gradient(${gradientStops.join(", ")})`
      : "#F5EDE5";

  return (
    <div className="rounded-[12px] border border-gray-200 bg-white p-4 sm:p-5">
      <PanelHeader
        title="Sales by Category"
        value={period}
        onChange={setPeriod}
        options={["This Month", "This Week", "This Year"]}
      />

      <div className="flex flex-wrap items-center justify-around gap-5 py-1">
        <div
          className="relative flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full"
          style={{ background: ringBackground }}
        >
          <div className="flex h-[82px] w-[82px] flex-col items-center justify-center rounded-full bg-white">
            <strong className="text-sm sm:text-base font-semibold text-stone-900">
              {total}
            </strong>
            <span className="text-xs text-stone-500">Total Sales</span>
          </div>
        </div>

        <div className="min-w-[145px] flex-1 space-y-3">
          {categories.length === 0 ? (
            <p className="text-xs sm:text-sm text-stone-500">
              No category breakdown yet.
            </p>
          ) : (
            categories.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-stone-500">{category.name}</span>
                </div>

                <strong className="font-semibold text-stone-900">
                  {category.percent}
                </strong>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [revenuePeriod, setRevenuePeriod] = useState("This Week");
  const [servicePeriod, setServicePeriod] = useState("This Month");
  const [salesPeriod, setSalesPeriod] = useState("This Month");

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const formattedWeekday = today.toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      {/* Welcome Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
            Hello, Admin!
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Welcome back to Belle Studio
          </p>
        </div>

        <div className="rounded-[10px] border border-gray-200 bg-white px-4 py-2.5 text-right">
          <p className="text-xs sm:text-sm font-semibold text-stone-900">
            {formattedDate}
          </p>
          <p className="text-xs text-stone-500">{formattedWeekday}</p>
        </div>
      </header>

      {/* Statistics */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {statsData.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            amount={stat.amount}
            description={stat.description}
            iconType={stat.iconType}
          />
        ))}
      </section>

      {/* Main Dashboard Grid */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Appointments */}
        <Appointments />

        {/* Revenue */}
        <div className="rounded-[12px] border border-gray-200 bg-white p-4 sm:p-5">
          <PanelHeader
            title="Revenue Overview"
            value={revenuePeriod}
            onChange={setRevenuePeriod}
            options={["This Week", "This Month", "This Year"]}
          />

          <RevenueChart period={revenuePeriod} />
        </div>

        {/* Top Services */}
        <TopServices period={servicePeriod} setPeriod={setServicePeriod} />

        {/* Sales */}
        <SalesCategory period={salesPeriod} setPeriod={setSalesPeriod} />
      </section>
    </div>
  );
>>>>>>> fetchapi
}