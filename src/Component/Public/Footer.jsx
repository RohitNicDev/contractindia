import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  CheckCircle2,
  Send,
} from "lucide-react";
import logo from "../../assets/IMG/logo_con1.png";
import footerBg from "../../assets/IMG/slider-infrastructure.jpg";

const LINK_COLS = [
  {
    title: "Our Services",
    links: [
      { name: "Contractor Services", to: "/services/contractor" },
      { name: "Consulting Services", to: "/services/consulting" },
      { name: "Tender Services", to: "/services/tender" },
      { name: "Material Supply", to: "/services/material-supply" },
      { name: "Legal Contracts", to: "/services/legal-contracts" },
      { name: "Contraction Audit", to: "/services/contraction-audit" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", to: "/about" },
      { name: "Our Projects", to: "/projects" },
      { name: "Browse Companies", to: "/company-list" },
      { name: "Marketplace", to: "/marketplace" },
      { name: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { name: "Register Your Company", to: "/register" },
      { name: "Login", to: "/login" },
      { name: "Talk to an Expert", to: "/contact" },
    ],
  },
];

const SOCIALS = [
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com" },
  { label: "Twitter / X", icon: Twitter, href: "https://twitter.com" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com" },
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com" },
  { label: "YouTube", icon: Youtube, href: "https://www.youtube.com" },
];

const CONTACTS = [
  {
    icon: Mail,
    label: "Email us",
    value: "pgcprojects@contractsindia.in",
    href: "mailto:pgcprojects@contractsindia.in",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+91 99994 18599",
    href: "tel:+919999418599",
  },
  {
    icon: MapPin,
    label: "Head office",
    value: "Choubey Colony, Raipur – 492001, Chhattisgarh",
    href: "https://maps.google.com/?q=Choubey+Colony+Raipur+492001",
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // "error" | "done" | null

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("done");
  };

  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#07101f] text-slate-300">
      {/* ── Decorative backdrop ── */}
      <img
        src={footerBg}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07101f] via-[#0a1628]/80 to-[#07101f]" />
      {/* Amber brand line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* ── CTA panel ── */}
        <div className="relative mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 px-6 py-8 shadow-2xl shadow-amber-500/10 sm:px-10 sm:py-10 lg:mt-14">
          <div
            aria-hidden
            className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/20"
          />
          <div
            aria-hidden
            className="absolute -bottom-28 right-24 h-56 w-56 rounded-full bg-[#162646]/10"
          />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#162646]/70">
                Join 50,000+ verified partners
              </p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight text-[#162646] sm:text-3xl">
                Ready to grow your construction business?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#162646]/80 sm:text-base">
                Register your company for free and get discovered by EPC
                contractors, consultants and clients across India.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <Link
                to="/register"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#162646] px-6 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:text-base"
              >
                Register Your Company
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#162646]/30 px-6 py-3 text-sm font-bold text-[#162646] transition-colors hover:bg-white/30 sm:text-base"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>

        {/* ── Main footer grid ── */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* Brand + newsletter */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg">
                <img
                  src={logo}
                  alt="Contracts India Logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-400/80">
                  M/S PGC Projects
                </span>
                <span className="block text-xl font-black tracking-tight text-white">
                  Contracts India™
                </span>
                <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Construction &amp; Infrastructure
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              India&rsquo;s B2B ecosystem for construction — connecting
              verified contractors, consultants, labs and suppliers for
              tenders, projects and procurement.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
                <BadgeCheck size={13} className="text-amber-400" />
                Verified B2B Platform
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
                <MapPin size={13} className="text-amber-400" />
                Pan-India Coverage
              </span>
            </div>

            {/* Newsletter */}
            <div className="mt-7">
              <h3 className="text-sm font-bold text-white">
                Get tender &amp; project updates
              </h3>
              {status === "done" ? (
                <p className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300">
                  <CheckCircle2 size={18} />
                  Subscribed! Updates will land in {email}
                </p>
              ) : (
                <form onSubmit={subscribe} className="mt-3" noValidate>
                  <div
                    className={`flex max-w-sm items-center gap-2 rounded-xl border bg-white/5 p-1.5 backdrop-blur transition-colors focus-within:border-amber-400/60 ${
                      status === "error"
                        ? "border-red-400/60"
                        : "border-white/10"
                    }`}
                  >
                    <Mail
                      size={16}
                      className="ml-2 shrink-0 text-slate-500"
                    />
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address for newsletter
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus(null);
                      }}
                      placeholder="Enter your email"
                      className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-300 text-[#1a1206] shadow transition-transform hover:-translate-y-0.5 active:scale-95"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                  {status === "error" && (
                    <p className="mt-2 text-xs font-medium text-red-300">
                      Please enter a valid email address.
                    </p>
                  )}
                  <p className="mt-2 text-[11px] text-slate-500">
                    One useful email a week. No spam, unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Link columns */}
          {LINK_COLS.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="lg:col-span-2"
            >
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-white">
                {col.title}
              </h3>
              <span className="mt-3 block h-0.5 w-8 rounded-full bg-amber-400" />
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-amber-300"
                    >
                      <ArrowRight
                        size={13}
                        className="-ml-5 text-amber-400 opacity-0 transition-all group-hover:ml-0 group-hover:opacity-100"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact + socials */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-[13px] font-bold uppercase tracking-widest text-white">
              Get in Touch
            </h3>
            <span className="mt-3 block h-0.5 w-8 rounded-full bg-amber-400" />
            <ul className="mt-5 space-y-4">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="group flex items-start gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-[#1a1206]">
                      <c.icon size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {c.label}
                      </span>
                      <span className="mt-0.5 block break-words text-sm font-medium text-slate-300 transition-colors group-hover:text-white">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Contracts India on ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-400 hover:text-[#1a1206]"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant watermark */}
        <div
          aria-hidden
          className="pointer-events-none select-none overflow-hidden text-center leading-none"
        >
          <span className="block whitespace-nowrap text-[13.5vw] font-black tracking-tight text-white/[0.04] lg:text-[11rem]">
            ContractsIndia
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500">
            © {year} Contracts India™ · M/S PGC Projects. All rights
            reserved.
          </p>
          <p className="hidden text-xs text-slate-500 md:block">
            Integrated Solution for Construction &amp; Infrastructure
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-2 pl-4 pr-2 text-xs font-bold text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-[#1a1206] transition-transform group-hover:-translate-y-0.5">
              <ArrowUp size={15} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
