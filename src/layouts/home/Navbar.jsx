
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Menu, X } from "lucide-react";
import {
  clearAuth,
  getStoredUser,
  getToken,
  homeFor,
} from "../../utils/auth";

const ROLES = ["Customer", "Stylist", "Admin", "Receptionist"];

const C = {
  ink: "#26264a",
  brown: "#a26a3f",
  tan: "#d9a878",
  blush: "#f5ebe7",
};

const serif = {
  fontFamily: "'Playfair Display', Georgia, serif",
};

const navLinkClass = ({ isActive }) =>
  `relative flex h-full items-center text-sm focus:outline-none focus-visible:underline ${
    isActive
      ? "font-semibold text-[#a26a3f]"
      : "font-medium text-[#26264a]"
  }`;

const mobileNavLinkClass = ({ isActive }) =>
  `block w-full py-3 text-left text-sm font-medium ${
    isActive
      ? "font-semibold text-[#a26a3f]"
      : "text-[#26264a]"
  }`;

function Dropdown({
  label,
  trigger,
  triggerClass,
  triggerStyle,
  items,
  onSelect,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) &&
        setOpen(false)
      }
      onKeyDown={(e) =>
        e.key === "Escape" && setOpen(false)
      }
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 ${triggerClass}`}
        style={triggerStyle}
      >
        {trigger}
        <ChevronDown size={14} />
      </button>

      {open && (
        <ul className="absolute right-0 z-20 mt-2 w-40 rounded-lg border border-gray-100 bg-white py-1 shadow-lg">
          {items.map((item) => (
            <li key={item}>
              <button
                type="button"
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                onClick={() => {
                  onSelect?.(item);
                  setOpen(false);
                }}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar({
  userName = "Julia",
  avatarSrc,
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const storedUser = getStoredUser();
  const displayName = storedUser?.name || userName;

  const currentRole = storedUser?.role?.toLowerCase();

  const handleRoleSelect = (selectedRole) => {
    setMenuOpen(false);

    const token = getToken();

    const roleRoutes = {
      Customer: {
        role: "customer",
        path: "/book",
      },
      Stylist: {
        role: "stylist",
        path: "/stylist",
      },
      Admin: {
        role: "admin",
        path: homeFor("admin"),
      },
      Receptionist: {
        role: "receptionist",
        path: homeFor("receptionist"),
      },
    };

    const selected = roleRoutes[selectedRole];

    if (!selected) return;

    // Customer public booking page
    if (selectedRole === "Customer") {
      navigate("/book");
      return;
    }

    // Check login and role
    if (token && currentRole === selected.role) {
      navigate(selected.path);
    } else {
      navigate("/login", {
        replace: true,
        state: {
          from: selected.path,
          requiredRole: selected.role,
        },
      });
    }
  };

  const handleAccountSelect = (item) => {
    if (item === "Sign out") {
      clearAuth();
      navigate("/login", { replace: true });
    }

    if (item === "Settings") {
      navigate("/dashboard/Settings");
    }

    if (item === "Profile") {
      navigate("/dashboard/profile");
    }
  };

  const handleNavClick = (label) => {
    setMenuOpen(false);
    onNavigate?.(label);
  };

  return (
    <header
      className="relative w-full border-b border-gray-100 bg-white"
      style={{ color: C.ink }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display&display=swap');`}
      </style>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8 lg:px-12">

        {/* Logo */}
        <NavLink
          to="/book"
          className="flex items-center gap-3 lg:gap-5"
        >
          <span className="text-3xl" style={serif}>
            Belly
          </span>

          <span
            className="hidden text-xs uppercase sm:inline"
            style={{ color: C.brown }}
          >
            Salon &amp; Wellness
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden h-full items-center gap-10 lg:flex">

          <NavLink
            to="/book"
            end
            className={navLinkClass}
            onClick={() => handleNavClick("Book a visit")}
          >
            {({ isActive }) => (
              <>
                Book a visit
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ background: C.tan }}
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/book/my-appointments"
            className={navLinkClass}
            onClick={() => handleNavClick("My appointments")}
          >
            {({ isActive }) => (
              <>
                My appointments
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ background: C.tan }}
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/book/Oursalon"
            className={navLinkClass}
            onClick={() => handleNavClick("Our salon")}
          >
            {({ isActive }) => (
              <>
                Our salon
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ background: C.tan }}
                  />
                )}
              </>
            )}
          </NavLink>

        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Role Dropdown */}
          <div className="hidden sm:block">
            <Dropdown
              label="Switch role"
              trigger={
                <span>
                  {ROLES.find(
                    (r) => r.toLowerCase() === currentRole
                  ) || "Customer"}
                </span>
              }
              triggerClass="px-4 py-2 text-sm font-semibold"
              triggerStyle={{ background: C.blush }}
              items={ROLES}
              onSelect={handleRoleSelect}
            />
          </div>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-full p-1 hover:bg-gray-100"
          >
            <Bell size={20} />
          </button>

          {/* Account Dropdown */}
          <Dropdown
            label="Account menu"
            triggerClass="text-sm font-medium"
            items={["Profile", "Settings", "Sign out"]}
            onSelect={handleAccountSelect}
            trigger={
              <>
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt=""
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{ background: C.blush }}
                  >
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                )}

                <span className="hidden sm:inline">
                  {displayName}
                </span>
              </>
            }
          />

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="border-t border-gray-100 px-4 py-2 lg:hidden">

          <NavLink
            to="/book"
            end
            className={mobileNavLinkClass}
            onClick={() => handleNavClick("Book a visit")}
          >
            Book a visit
          </NavLink>

          <NavLink
            to="/book/my-appointments"
            className={mobileNavLinkClass}
            onClick={() => handleNavClick("My appointments")}
          >
            My appointments
          </NavLink>

          <NavLink
            to="/book/Oursalon"
            className={mobileNavLinkClass}
            onClick={() => handleNavClick("Our salon")}
          >
            Our salon
          </NavLink>

          {/* Mobile Role Selection */}
          <div className="flex flex-wrap gap-2 py-3 sm:hidden">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleSelect(r)}
                className="rounded-lg px-3 py-2 text-sm"
                style={{
                  background:
                    r.toLowerCase() === currentRole
                      ? C.blush
                      : "transparent",
                }}
              >
                {r}
              </button>
            ))}
          </div>

        </nav>
      )}
    </header>
  );
}
