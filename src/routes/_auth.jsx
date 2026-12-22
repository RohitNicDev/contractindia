import { useEffect, useRef, useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Home,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import logo from "../assets/IMG/logo_con1.png";

/* ═══════════════════════════════════════════════════════════
   🖱️ MOUSE GLOW — sirf fine pointer (desktop) par chalta hai.
   Touch devices par skip, taaki battery aur performance bache.
   ═══════════════════════════════════════════════════════════ */
const MouseGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx - 200}px, ${cy - 200}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[400px] w-[400px] rounded-full will-change-transform md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(245,158,11,0.13) 0%, rgba(22,38,70,0.06) 45%, transparent 70%)",
      }}
    />
  );
};

/* ═══════════════════════════════════════════════════════════
   💧 CLICK RIPPLES — interactive elements par nahi, aur
   mobile par max 4 active taaki clutter na ho.
   ═══════════════════════════════════════════════════════════ */
const RippleLayer = ({ ripples, reduceMotion }) => {
  if (reduceMotion) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {ripples.map((r) => (
        <span key={r.id}>
          <motion.span
            initial={{ scale: 0, opacity: 0.55 }}
            animate={{ scale: 4.2, opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute rounded-full"
            style={{
              left: r.x - 30,
              top: r.y - 30,
              width: 60,
              height: 60,
              border: "1.5px solid rgba(245,158,11,0.55)",
              background:
                "radial-gradient(circle, rgba(245,158,11,0.22) 0%, transparent 65%)",
            }}
          />
          <motion.span
            initial={{ scale: 0, opacity: 0.4 }}
            animate={{ scale: 3.2, opacity: 0 }}
            transition={{ duration: 1.05, delay: 0.12, ease: "easeOut" }}
            className="absolute rounded-full"
            style={{
              left: r.x - 30,
              top: r.y - 30,
              width: 60,
              height: 60,
              border: "1.5px solid rgba(22,38,70,0.35)",
            }}
          />
        </span>
      ))}
    </div>
  );
};

const HERO_BY_PATH = {
  "/register": {
    kicker: "Contracts India™",
    title: "Build your",
    highlight: "business profile",
    subtitle:
      "Connect with contractors, consultants and suppliers across India through one powerful platform.",
    bullets: [
      { icon: Building2, text: "Verified contractor & supplier ecosystem" },
      { icon: ShieldCheck, text: "Secure onboarding with trusted verification" },
    ],
  },
  "/login": {
    kicker: "WELCOME BACK",
    title: "Access your",
    highlight: "workspace",
    subtitle: "Pick up right where you left off — your projects are waiting.",
    bullets: [
      { icon: ShieldCheck, text: "Verified contractor & supplier ecosystem" },
      { icon: Building2, text: "Centralized contractor management" },
    ],
  },
  "/otp": {
    kicker: "SECURITY CHECK",
    title: "Verify your",
    highlight: "identity",
    subtitle:
      "Enter the verification code sent to your email or mobile number.",
    bullets: [
      { icon: ShieldCheck, text: "Fast and secure verification" },
      { icon: Sparkles, text: "Protected access to your account" },
    ],
  },
};

const DEFAULT_HERO = HERO_BY_PATH["/login"];

export default function AuthLayout() {
  const { pathname } = useLocation();
  const hero = HERO_BY_PATH[pathname] ?? DEFAULT_HERO;
  const reduceMotion = useReducedMotion();

  const rootRef = useRef(null);
  const [ripples, setRipples] = useState([]);

  const spawnRipple = (e) => {
    if (reduceMotion) return;
    if (e.target.closest("button, a, input, select, textarea, form")) return;

    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;

    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1200);
  };

  const fadeUp = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <div
      ref={rootRef}
      onPointerDown={spawnRipple}
      className="relative min-h-[100dvh] overflow-x-hidden bg-[#f4f6fb] text-slate-900"
    >
      {/* Conic border animation + responsive utilities */}
      <style>{`
        @property --border-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes border-spin {
          to { --border-angle: 360deg; }
        }
        .animated-border-ring {
          --border-angle: 0deg;
          background: conic-gradient(
            from var(--border-angle),
            rgba(22, 38, 70, 0.30) 0%,
            rgba(22, 38, 70, 0.30) 30%,
            #f59e0b 45%,
            #fbbf24 52%,
            #0ea5e9 66%,
            rgba(22, 38, 70, 0.30) 79%,
            rgba(22, 38, 70, 0.30) 100%
          );
          animation: border-spin 6s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animated-border-ring { animation: none; }
        }
        .safe-top { padding-top: max(1rem, env(safe-area-inset-top)); }
        .safe-bottom { padding-bottom: max(1.25rem, env(safe-area-inset-bottom)); }
      `}</style>

      {/* ── Background ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(22,38,70,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(22,38,70,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <motion.div
          className="absolute -left-[25%] top-[-5%] h-[min(120vw,520px)] w-[min(120vw,520px)] rounded-full blur-[70px] sm:-left-[15%] sm:top-[5%] sm:blur-[120px]"
          style={{ background: "rgba(22,38,70,0.35)" }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <motion.div
          className="absolute -right-[25%] top-[10%] h-[min(110vw,480px)] w-[min(110vw,480px)] rounded-full blur-[70px] sm:-right-[12%] sm:top-[15%] sm:blur-[120px]"
          style={{ background: "rgba(245,158,11,0.3)" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.35, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease: "easeOut" }}
        />
        <motion.div
          className="absolute -bottom-[10%] left-[10%] h-[min(100vw,440px)] w-[min(100vw,440px)] rounded-full blur-[70px] sm:left-[22%] sm:blur-[120px]"
          style={{ background: "rgba(59,130,246,0.22)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, delay: 0.2 }}
        />
        <motion.div
          className="absolute bottom-[12%] right-[-10%] h-[min(90vw,360px)] w-[min(90vw,360px)] rounded-full blur-[70px] sm:right-[8%] sm:blur-[120px]"
          style={{ background: "rgba(251,191,36,0.2)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.28 }}
          transition={{ duration: 1.1, delay: 0.25 }}
        />
      </div>

      <MouseGlow />
      <RippleLayer ripples={ripples} reduceMotion={reduceMotion} />

      {/* ── Main layout: mobile par single column, lg par two columns ── */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col lg:flex-row">

        {/* ── LEFT: hero (sirf desktop/tablet landscape par full) ── */}
        <motion.section
          {...fadeUp}
          className="relative hidden flex-col justify-center px-6 py-12 lg:flex lg:w-1/2 lg:px-16 xl:px-24"
        >
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-600 no-underline shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#162646]/40 hover:bg-white hover:text-[#162646] hover:shadow-md"
            >
              <Home className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img src={logo} alt="Contracts India Logo" className="h-9 w-9 rounded-xl object-contain" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-[#162646]">Contracts India™</h2>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Integrated Solution For Construction &amp; Infrastructure
              </p>
            </div>
          </div>

          <div className="mb-4 inline-flex w-fit items-center gap-2.5 rounded-full border border-amber-500/25 bg-amber-400/10 px-4 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-600">
              {hero.kicker}
            </span>
          </div>

          <h1 className="mt-1 max-w-xl text-5xl font-black leading-[1.08] tracking-tight text-[#162646] xl:text-6xl">
            {hero.title}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(120deg, #162646 0%, #192f46 55%, #165f46 100%)",
                WebkitBackgroundClip: "text",
              }}
            >
              {hero.highlight}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-500">{hero.subtitle}</p>

          <div className="mt-9 grid max-w-xl gap-3">
            {hero.bullets.map((item) => (
              <div
                key={item.text}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-amber-300 hover:bg-white hover:shadow-lg hover:shadow-amber-900/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#162646] text-amber-400 shadow-md">
                  <item.icon className="h-5 w-5" />
                </div>
                <p className="flex-1 text-base font-semibold text-slate-700">{item.text}</p>
                <ArrowRight className="h-4 w-4 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-amber-500" />
              </div>
            ))}
          </div>
        </motion.section>

        {/* ── RIGHT: form / Outlet ── */}
        <motion.section
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.08 }}
          className="relative flex w-full flex-1 flex-col items-center justify-center px-4 safe-top safe-bottom sm:px-8 lg:w-1/2 lg:px-10 lg:py-10"
        >
          {/* Mobile / tablet header — compact, lg par hidden */}
          <div className="mb-5 w-full max-w-xl lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/"
                aria-label="Back to home"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 no-underline shadow-sm backdrop-blur-sm"
              >
                <Home className="h-3.5 w-3.5" />
                Home
              </Link>

              <div className="flex items-center gap-2">
                <img
                  src={logo}
                  alt="Contracts India Logo"
                  className="h-8 w-8 rounded-lg border border-slate-200 bg-white object-contain p-0.5 shadow-sm"
                />
                <span className="text-sm font-black tracking-tight text-[#162646]">
                  Contracts India™
                </span>
              </div>
            </div>

            <div className="mt-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-400/10 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600">
                  {hero.kicker}
                </span>
              </span>
              <h1 className="mt-3 text-2xl font-black leading-tight tracking-tight text-[#162646] sm:text-3xl">
                {hero.title}{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(120deg, #162646 0%, #165f46 100%)",
                    WebkitBackgroundClip: "text",
                  }}
                >
                  {hero.highlight}
                </span>
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{hero.subtitle}</p>

              {/* Feature chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {hero.bullets.map((item) => (
                  <span
                    key={item.text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm"
                  >
                    <item.icon className="h-3.5 w-3.5 text-amber-500" />
                    {item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-xl">
            {/* Glow behind card */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[36px] opacity-60 blur-2xl sm:-inset-6 sm:rounded-[44px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245,158,11,0.12) 0%, rgba(22,38,70,0.08) 60%, transparent 100%)",
              }}
            />

            {/* Animated border card */}
            <div className="animated-border-ring relative rounded-[24px] p-[2px] shadow-[0_20px_60px_-20px_rgba(22,38,70,0.32)] sm:rounded-[30px]">
              <div className="relative overflow-hidden rounded-[22px] bg-white/95 backdrop-blur-2xl sm:rounded-[28px]">
                <div className="relative z-10 p-5 sm:p-8 md:p-10">
                  <Outlet />
                </div>
              </div>
            </div>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] font-semibold text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              256-bit encrypted · ISO certified platform
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}