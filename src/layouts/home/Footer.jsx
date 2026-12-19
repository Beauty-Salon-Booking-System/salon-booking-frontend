import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

const columns = [
  {
    title: "Services",
    links: ["Hair", "Skin & facial", "Nails", "Wellness"],
  },
  {
    title: "Your visits",
    links: ["Book a visit", "My appointments", "Our salon"],
  },
];

// Replace with your salon's real details
const contact = [
  { Icon: MapPin, text: "Your street address, City" },
  { Icon: Phone, text: "Your phone number" },
  { Icon: Clock, text: "Your opening hours" },
];

const linkClass =
  "rounded text-sm text-slate-500 transition-colors hover:text-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600";

const toHref = (label) =>
  "/" + label.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-");

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 text-slate-800">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-12 py-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl" style={serif}>Belly</span>
              <span className="text-xs uppercase tracking-wide text-amber-700">
                Salon &amp; wellness
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              Thoughtful care. Expert hands. A beautiful you.
            </p>
            <a
              href="/book-a-visit"
              className="mt-6 inline-block rounded-md bg-slate-800 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
            >
              Book a visit
            </a>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            {columns.map(({ title, links }) => (
              <nav key={title} aria-label={title} >
                <h3 className="text-lg" style={serif}>{title}</h3>
                <ul className="mt-4 space-y-3">
                  {links.map((label) => (
                    <li key={label}>
                      <a href={toHref(label)} className={linkClass}>{label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="rounded-lg bg-rose-50 p-6">
              <h3 className="text-lg" style={serif}>Visit us</h3>
              <ul className="mt-4 space-y-3">
                {contact.map(({ Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 text-sm text-slate-600">
                    <Icon className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
              <a href="/contact" className={`${linkClass} mt-5 inline-flex items-center gap-1 font-medium`}>
                Need a hand? Contact the salon
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-stone-200 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Belly Salon &amp; Wellness. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-amber-700">Privacy</a>
            <a href="/terms" className="hover:text-amber-700">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
