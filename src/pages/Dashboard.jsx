
import React, { useState } from "react";
import "./App.css";

const menuItems = [
  { icon: "▦", name: "Dashboard" },
  { icon: "♙", name: "Receptionist" },
  { icon: "▣", name: "Appointments" },
  { icon: "♧", name: "Customers" },
  { icon: "♙", name: "Staff" },
  { icon: "✂", name: "Services" },
  { icon: "▤", name: "Packages" },
  { icon: "▣", name: "Invoices" },
  { icon: "▧", name: "Payments" },
  { icon: "▥", name: "Reports" },
  { icon: "▨", name: "Analytics" },
];

const appointments = [
  {
    time: "09:30 AM",
    name: "Claire Watson",
    service: "Hair Cut & Blow Dry",
    staff: "Jessica",
    status: "Confirmed",
    avatar: "👩🏻",
  },
  {
    time: "11:00 AM",
    name: "Sophie Brown",
    service: "Hair Coloring",
    staff: "Sophia",
    status: "Confirmed",
    avatar: "👩🏽",
  },
  {
    time: "01:00 PM",
    name: "Maya Davis",
    service: "Facial Treatment",
    staff: "Mia",
    status: "Pending",
    avatar: "👩🏼",
  },
  {
    time: "03:30 PM",
    name: "Elena Miller",
    service: "Nail Art",
    staff: "Emily",
    status: "Confirmed",
    avatar: "👩🏻‍🦰",
  },
];

const services = [
  { name: "Hair Cut", amount: 320, percent: "+15%", width: 80 },
  { name: "Hair Coloring", amount: 210, percent: "+10%", width: 60 },
  { name: "Facial", amount: 180, percent: "+8%", width: 50 },
  { name: "Nail Art", amount: 150, percent: "+5%", width: 40 },
];

function RevenueChart() {
  return (
    <div className="chart-container">
      <div className="chart-y-labels">
        <span>$4K</span>
        <span>$3K</span>
        <span>$2K</span>
        <span>$1K</span>
        <span>$0</span>
      </div>

      <div className="chart-content">
        <svg
          viewBox="0 0 520 190"
          preserveAspectRatio="none"
          className="revenue-svg"
        >
          <defs>
            <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9a6338" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#9a6338" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[20, 55, 90, 125, 160].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="520"
              y2={y}
              stroke="#e9e5e2"
              strokeDasharray="4 5"
            />
          ))}

          <path
            d="M15 132 C45 130, 60 76, 105 78 S155 142, 200 119 S250 49, 295 87 S345 151, 385 61 S455 72, 505 48 L505 160 L15 160 Z"
            fill="url(#chartFill)"
          />

          <path
            d="M15 132 C45 130, 60 76, 105 78 S155 142, 200 119 S250 49, 295 87 S345 151, 385 61 S455 72, 505 48"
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

        <div className="chart-days">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [period, setPeriod] = useState("This Week");
  const [servicePeriod, setServicePeriod] = useState("This Month");

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">B</div>
          <div>
            <h3>Belle</h3>
            <p>Salon Studio</p>
          </div>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span className="menu-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="menu-item">
            <span className="menu-icon">ⓘ</span>
            Help
          </button>
          <button className="menu-item">
            <span className="menu-icon">⚙</span>
            Settings
          </button>
          <button className="menu-item">
            <span className="menu-icon">⇥</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Top Navbar */}
        <header className="topbar">
          <div className="search-box">
            <span>⌕</span>
            <input type="text" placeholder="Search anything..." />
          </div>

          <div className="topbar-right">
            <button className="notification">♧<i></i></button>
            <button className="mail-icon">✉</button>
            <div className="admin-profile">
              <div className="admin-avatar">👩🏻</div>
              <div>
                <h4>Admin</h4>
                <p>Super Admin</p>
              </div>
              <span>⌄</span>
            </div>
          </div>
        </header>

        {/* Welcome */}
        <section className="welcome-section">
          <div>
            <h1>Hello, Admin!</h1>
            <p>Welcome back to Belle Studio</p>
          </div>

          <div className="date-card">
            <strong>Nov 28, 2026</strong>
            <span>Saturday</span>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div>
              <p>Today's Revenue</p>
              <h2>$2,590.00</h2>
              <small className="positive">+12.5% from yesterday</small>
            </div>
            <div className="stat-icon">▣</div>
          </div>

          <div className="stat-card">
            <div>
              <p>Appointments</p>
              <h2>24</h2>
              <small className="positive">+8 new today</small>
            </div>
            <div className="stat-icon">▣</div>
          </div>

          <div className="stat-card">
            <div>
              <p>Total Customers</p>
              <h2>1,254</h2>
              <small className="positive">25 this week</small>
            </div>
            <div className="stat-icon">♧</div>
          </div>

          <div className="stat-card">
            <div>
              <p>Total Staff</p>
              <h2>18</h2>
              <small>Active employees</small>
            </div>
            <div className="stat-icon">♙</div>
          </div>
        </section>

        {/* First Row */}
        <section className="content-grid">

          {/* Appointments */}
          <div className="panel appointments-panel">
            <div className="panel-header">
              <h3>Today's Appointments</h3>
              <button className="view-all">View All</button>
            </div>

            <div className="appointment-list">
              {appointments.map((item) => (
                <div className="appointment-row" key={item.name}>
                  <span className="appointment-time">{item.time}</span>

                  <div className="customer-avatar">{item.avatar}</div>

                  <div className="appointment-info">
                    <h4>{item.name}</h4>
                    <p>{item.service}</p>
                  </div>

                  <span className="staff-name">{item.staff}</span>

                  <span
                    className={`status ${
                      item.status === "Pending" ? "pending" : ""
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Overview */}
          <div className="panel revenue-panel">
            <div className="panel-header">
              <h3>Revenue Overview</h3>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                <option>This Week</option>
                <option>This Month</option>
                <option>This Year</option>
              </select>
            </div>

            <RevenueChart />
          </div>

          {/* Top Services */}
          <div className="panel services-panel">
            <div className="panel-header">
              <h3>Top Services</h3>
              <select
                value={servicePeriod}
                onChange={(e) => setServicePeriod(e.target.value)}
              >
                <option>This Month</option>
                <option>This Week</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="service-list">
              {services.map((service, index) => (
                <div className="service-item" key={service.name}>
                  <div className="service-info">
                    <span>{service.name}</span>
                    <div>
                      <strong>{service.amount}</strong>
                      <small>{service.percent}</small>
                    </div>
                  </div>

                  <div className="progress-track">
                    <div
                      className={`progress-fill fill-${index}`}
                      style={{ width: `${service.width}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sales Category */}
          <div className="panel sales-panel">
            <div className="panel-header">
              <h3>Sales by Category</h3>
              <select defaultValue="This Month">
                <option>This Month</option>
                <option>This Week</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="sales-content">
              <div className="donut-chart">
                <div className="donut-center">
                  <strong>$12,590</strong>
                  <span>Total Sales</span>
                </div>
              </div>

              <div className="sales-legend">
                <div><i className="legend-one"></i><span>Services</span><strong>60%</strong></div>
                <div><i className="legend-two"></i><span>Products</span><strong>25%</strong></div>
                <div><i className="legend-three"></i><span>Packages</span><strong>10%</strong></div>
                <div><i className="legend-four"></i><span>Memberships</span><strong>5%</strong></div>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}

export default App;
