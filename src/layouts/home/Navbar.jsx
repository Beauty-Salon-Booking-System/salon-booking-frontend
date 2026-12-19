import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Menu, X } from "lucide-react";
import { clearAuth } from "../../utils/auth";

const LINKS = ["Book a visit", "My appointments", "Our salon"];
const ROLES = ["Customer", "Staff", "Admin"];

// Brand colors taken from the design
const C = {
  ink: "#26264a",
  brown: "#a26a3f",
  tan: "#d9a878",
  blush: "#f5ebe7",
};
const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

function Dropdown({ label, trigger, triggerClass, triggerStyle, items, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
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

export default function Navbar({ userName = "Julia", avatarSrc, onNavigate }) {
  const [active, setActive] = useState(LINKS[0]);
  const [role, setRole] = useState(ROLES[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleAccountSelect = (item) => {
    if (item === "Sign out") {
      clearAuth();
      navigate("/login", { replace: true });
    }
  };

  const go = (link) => {
    setActive(link);
    setMenuOpen(false);
    onNavigate?.(link);
  };

  return (
    <header className="relative w-full border-b border-gray-100 bg-white" style={{ color: C.ink }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display&display=swap');`}</style>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 lg:gap-5">
          <span className="text-3xl" style={serif}>Belly</span>
          <span className="hidden text-xs uppercase sm:inline" style={{ color: C.brown }}>
            Salon &amp; Wellness
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden h-full items-center gap-10 lg:flex">
          {LINKS.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => go(link)}
              aria-current={active === link ? "page" : undefined}
              className={`relative h-full text-sm focus:outline-none focus-visible:underline ${
                active === link ? "font-semibold" : "font-medium"
              }`}
              style={{ color: active === link ? C.brown : C.ink }}
            >
              {link}
              {active === link && (
                <span className="absolute inset-x-0 bottom-0 h-0.5" style={{ background: C.tan }} />
              )}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden sm:block">
            <Dropdown
              label="Switch role"
              trigger={<span>{role}</span>}
              triggerClass="px-4 py-2 text-sm font-semibold"
              triggerStyle={{ background: C.blush }}
              items={ROLES}
              onSelect={setRole}
            />
          </div>

          <button type="button" aria-label="Notifications" className="rounded-full p-1 hover:bg-gray-100">
            <Bell size={20} />
          </button>

          <Dropdown
            label="Account menu"
            triggerClass="text-sm font-medium"
            items={["Profile", "Settings", "Sign out"]}
            onSelect={handleAccountSelect}
            trigger={
              <>
                {avatarSrc ? (
                  <img src={avatarSrc} alt="" className="h-8 w-8 rounded-full object-cover" />
                ) : (
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{ background: C.blush }}
                  >
                    {userName.charAt(0)}
                  </span>
                )}
                <span className="hidden sm:inline">{userName}</span>
              </>
            }
          />

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-gray-100 px-4 py-2 lg:hidden">
          {LINKS.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => go(link)}
              className="block w-full py-3 text-left text-sm font-medium"
              style={{ color: active === link ? C.brown : C.ink }}
            >
              {link}
            </button>
          ))}
          <div className="flex gap-2 py-3 sm:hidden">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className="rounded-lg px-3 py-2 text-sm"
                style={{ background: role === r ? C.blush : "transparent" }}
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