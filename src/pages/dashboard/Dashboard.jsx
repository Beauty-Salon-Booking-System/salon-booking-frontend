
import React, { useState } from "react";


const appointments = [
  {
    time: "09:30 AM",
    name: "Claire Watson",
    service: "Hair Cut & Blow Dry",
    staff: "Jessica",
    status: "Confirmed",
    avatar: "CW",
    color: "bg-orange-100 text-orange-700",
  },
  {
    time: "11:00 AM",
    name: "Sophie Brown",
    service: "Hair Coloring",
    staff: "Sophia",
    status: "Confirmed",
    avatar: "SB",
    color: "bg-amber-100 text-amber-700",
  },
  {
    time: "01:00 PM",
    name: "Maya Davis",
    service: "Facial Treatment",
    staff: "Mia",
    status: "Pending",
    avatar: "MD",
    color: "bg-rose-100 text-rose-700",
  },
  {
    time: "03:30 PM",
    name: "Elena Miller",
    service: "Nail Art",
    staff: "Emily",
    status: "Confirmed",
    avatar: "EM",
    color: "bg-stone-200 text-stone-700",
  },
];

const services = [
  { name: "Hair Cut", amount: 320, percent: "+15%", width: "80%" },
  { name: "Hair Coloring", amount: 210, percent: "+10%", width: "60%" },
  { name: "Facial", amount: 180, percent: "+8%", width: "50%" },
  { name: "Nail Art", amount: 150, percent: "+5%", width: "40%" },
];

const categories = [
  { name: "Services", percent: "60%", color: "#895a36" },
  { name: "Products", percent: "25%", color: "#bd895e" },
  { name: "Packages", percent: "10%", color: "#725b4d" },
  { name: "Memberships", percent: "5%", color: "#f3e7e4" },
];

function RevenueChart() {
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
        <svg
          viewBox="0 0 520 190"
          className="h-[145px] w-full overflow-visible"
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
            />
          ))}

          <path
            d="M15 132 C45 130 60 76 105 78 S155 142 200 119 S250 49 295 87 S345 151 385 61 S455 72 505 48 L505 160 L15 160 Z"
            fill="url(#revenueFill)"
          />

          <path
            d="M15 132 C45 130 60 76 105 78 S155 142 200 119 S250 49 295 87 S345 151 385 61 S455 72 505 48"
            fill="none"
            stroke="#956037"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {[
            [15, 132],
            [105, 78],
            [200, 119],
            [295, 87],
            [385, 61],
            [505, 48],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="white"
              stroke="#956037"
              strokeWidth="2"
            />
          ))}
        </svg>

        <div className="flex justify-between text-xs text-gray-600">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, amount, description, icon }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
      <div>
        <p className="text-xs text-gray-600">{title}</p>
        <h2 className="mt-1 text-xl font-semibold text-gray-900">
          {amount}
        </h2>
        <p className="mt-1 text-[10px] text-[#956037]">{description}</p>
      </div>

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f6f3f1] text-lg text-[#956037]">
        {icon}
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
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-800">
          Today's Appointments
        </h3>

        <button className="text-xs text-[#956037] hover:underline">
          View All
        </button>
      </div>

      <div>
        {appointments.map((item) => (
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
        ))}
      </div>
    </div>
  );
}

function TopServices({ period, setPeriod }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <PanelHeader
        title="Top Services"
        value={period}
        onChange={setPeriod}
        options={["This Month", "This Week", "This Year"]}
      />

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
                  ][index],
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SalesCategory({ period, setPeriod }) {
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
          style={{
            background:
              "conic-gradient(#895a36 0% 60%, #bd895e 60% 85%, #725b4d 85% 95%, #f3e7e4 95% 100%)",
          }}
        >
          <div className="flex h-[82px] w-[82px] flex-col items-center justify-center rounded-full bg-white">
            <strong className="text-sm text-gray-800">$12,590</strong>
            <span className="text-[10px] text-gray-500">Total Sales</span>
          </div>
        </div>

        <div className="min-w-[145px] flex-1 space-y-3">
          {categories.map((category) => (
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
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [revenuePeriod, setRevenuePeriod] = useState("This Week");
  const [servicePeriod, setServicePeriod] = useState("This Month");
  const [salesPeriod, setSalesPeriod] = useState("This Month");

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
              Nov 21, 2026
            </p>
            <p className="text-[10px] text-gray-500">Saturday</p>
          </div>
        </header>

        {/* Statistics */}
        <section className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Today's Revenue"
            amount="$2,590.00"
            description="+12.5% from yesterday"
            icon="▣"
          />

          <StatCard
            title="Appointments"
            amount="24"
            description="+8 new today"
            icon="▣"
          />

          <StatCard
            title="Total Customers"
            amount="1,254"
            description="+25 this week"
            icon="♧"
          />

          <StatCard
            title="Total Staff"
            amount="18"
            description="Active employees"
            icon="♙"
          />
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

            <RevenueChart />
          </div>

          {/* Top Services */}
          <TopServices
            period={servicePeriod}
            setPeriod={setServicePeriod}
          />

          {/* Sales */}
          <SalesCategory
            period={salesPeriod}
            setPeriod={setSalesPeriod}
          />

        </section>
      </div>
    </div>
  );
}
