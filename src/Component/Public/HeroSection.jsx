import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  BadgeCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import slideConstruction from "../../assets/IMG/slider-construction.jpg";
import slideConsulting from "../../assets/IMG/slider-consulting.jpg";
import slide4 from "../../assets/IMG/slider4.jpeg";
import slideInfrastructure from "../../assets/IMG/slider-infrastructure.jpg";

const SLIDE_MS = 6500;

const slides = [
  {
    image: slideConstruction,
    alt: "Construction site with tower cranes and workers in safety gear at sunset",
    tab: "Contractors",
    badge: "Verified Contractors",
    title: "Hire Top Civil",
    accent: "Experts",
    desc: "Connect with 50,000+ verified EPC contractors, consultants, architects and engineers — all in one place.",
    objectPosition: "center center",
    secondary: { label: "Talk to an Expert", path: "/contact" },
  },
  {
    image: slideConsulting,
    alt: "Engineers reviewing project drawings and a tablet at a site office",
    tab: "Consulting",
    badge: "Consulting Services",
    title: "Expert Project",
    accent: "Consulting",
    desc: "Get support for DPR, estimation, project planning, approvals, tender documentation and compliance.",
    objectPosition: "center center",
    secondary: { label: "Explore Consulting", path: "/services/consulting" },
  },
  // {
  //   image: slideLab,
  //   alt: "Technician testing a concrete cube in a modern material testing laboratory",
  //   tab: "Lab Testing",
  //   badge: "Industrial Lab Services",
  //   title: "Certified Testing &",
  //   accent: "Inspection",
  //   desc: "Book NABL-accredited labs for material testing, quality assurance and soil investigation across India.",
  //   objectPosition: "center center",
  //   secondary: { label: "Talk to an Expert", path: "/contact" },
  // },
  {
    image: slide4,
    alt: "Technician testing a concrete cube in a modern material testing laboratory",
    tab: "Lab Testing",
    badge: "Industrial Lab Services",
    title: "Certified Testing &",
    accent: "Inspection",
    desc: "Book NABL-accredited labs for material testing, quality assurance and soil investigation across India.",
    objectPosition: "center center",
    secondary: { label: "Talk to an Expert", path: "/contact" },
  },
  {
    image: slideInfrastructure,
    alt: "Aerial view of a cable-stayed bridge and highway interchange over a river at dusk",
    tab: "Infrastructure",
    badge: "Pan-India Projects",
    title: "Building India's",
    accent: "Infrastructure",
    desc: "Discover live projects, tenders and partners across highways, bridges, buildings and urban development.",
    objectPosition: "center center",
    secondary: { label: "Explore Projects", path: "/projects" },
  },
];

const STATS = [
  { value: "50,000+", label: "Verified partners" },
  { value: "Pan-India", label: "All-state coverage" },
  { value: "EPC • PMC • Labs", label: "One platform" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const pad = (n) => String(n).padStart(2, "0");

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [[dir], setDir] = useState([0]);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchX = useRef(null);
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const count = slides.length;
  const paused = hoverPaused || userPaused || reduceMotion;
  const slide = slides[index];

  const goTo = useCallback(
    (nextIndex, direction) => {
      setDir([direction]);
      setIndex(((nextIndex % count) + count) % count);
      setProgress(0);
    },
    [count]
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  /* Preload the rest of the slides after first paint */
  useEffect(() => {
    slides.slice(1).forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  /* Autoplay — one interval drives both advance + progress bar, so
     pausing (hover / focus / explicit pause) freezes both in sync. */
  useEffect(() => {
    if (paused) return undefined;
    const step = 100 / (SLIDE_MS / 100);
    const t = setInterval(() => setProgress((p) => Math.min(p + step, 100)), 100);
    return () => clearInterval(t);
  }, [paused]);

  /* Advance when the progress bar completes */
  useEffect(() => {
    if (progress >= 100) goTo(index + 1, 1);
  }, [progress, index, goTo]);

  /* Touch swipe */
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else prev();
    }
    touchX.current = null;
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured services"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={() => setHoverPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative w-full overflow-hidden bg-[#0a1628] text-white outline-none fallback-vh h-[80svh] min-h-[520px] max-h-[860px] sm:h-[84svh] lg:h-[88svh]"
    >
      {/* ── Background images: crossfade + slow Ken Burns zoom ── */}
      <AnimatePresence initial={false} custom={dir}>
        <motion.img
          key={index}
          src={slide.image}
          alt={slide.alt}
          style={{ objectPosition: slide.objectPosition }}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: reduceMotion ? 1 : 1.01 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: SLIDE_MS / 1000 + 1, ease: "linear" },
          }}
          draggable={false}
        />
      </AnimatePresence>

      {/* ── Readability overlays ── */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07101f]/95 via-[#07101f]/35 to-[#07101f]/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07101f]/75 via-[#07101f]/20 to-transparent" />

      {/* ── Slide counter (sm+) ── */}
      {/* <div className="absolute right-5 top-5 z-20 hidden items-center gap-2 text-xs font-semibold tracking-widest text-white/70 sm:flex lg:right-12 lg:top-8">
        <span className="text-amber-300">{pad(index + 1)}</span>
        <span className="h-px w-8 bg-white/40" aria-hidden />
        <span>{pad(count)}</span>
      </div> */}

      {/* ── Content ── */}
      <div className="relative z-10 flex h-full items-end">
        <div className="mx-auto w-full max-w-7xl px-4 pb-32 sm:px-8 sm:pb-36 lg:px-12 lg:pb-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              variants={container}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -14, transition: { duration: 0.22 } }}
              className="max-w-2xl"
            >
              <motion.span
                variants={item}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300 backdrop-blur-md sm:px-4 sm:text-[11px]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                {slide.badge}
              </motion.span>

              <motion.h1
                variants={item}
                className="mt-4 text-[34px] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-[68px]"
              >
                {slide.title}{" "}
                <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-500 bg-clip-text text-transparent">
                  {slide.accent}
                </span>
              </motion.h1>

              <motion.p
                variants={item}
                className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base lg:text-lg"
              >
                {slide.desc}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* CTAs — full-width stacked on mobile, inline from sm up */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 lg:mt-8">
            <button
              onClick={() => navigate("/register")}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-amber-500 to-amber-300 px-6 py-3 text-sm font-bold text-[#1a1206] shadow-lg shadow-amber-500/30 transition-transform hover:-translate-y-0.5 sm:w-auto sm:text-base"
            >
              Register Your Company
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => navigate(slide.secondary.path)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:w-auto sm:text-base"
            >
              {slide.secondary.label}
            </button>
          </div>

          {/* Trust stats */}
          <dl className="mt-7 hidden max-w-lg grid-cols-3 gap-4 sm:grid lg:mt-9">
            {STATS.map((s) => (
              <div key={s.label} className="border-l border-white/20 pl-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-sm font-extrabold text-white lg:text-base">
                  {s.value}
                </dd>
                <dd className="mt-0.5 text-[11px] text-white/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* ── Bottom controls: progress tabs + prev / pause / next ── */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="mx-auto flex w-full max-w-7xl items-end gap-3 px-4 pb-4 sm:gap-5 sm:px-8 sm:pb-6 lg:px-12">
          {/* Progress tabs */}
          <div
            className="flex flex-1 items-end gap-2 sm:gap-3"
            role="tablist"
            aria-label="Slides"
          >
            {slides.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.tab}
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${i + 1}: ${s.tab}`}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  className="group flex-1 py-1 text-left"
                >
                  {/* segment bar */}
                  <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                    <span
                      className="block h-full rounded-full bg-amber-400"
                      style={{
                        width: active
                          ? `${progress}%`
                          : i < index
                            ? "100%"
                            : "0%",
                      }}
                    />
                  </span>
                  {/* label (desktop) */}
                  <span
                    className={`mt-2 hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors md:flex ${
                      active
                        ? "text-amber-300"
                        : "text-white/55 group-hover:text-white"
                    }`}
                  >
                    <BadgeCheck
                      size={13}
                      className={active ? "text-amber-400" : "text-white/35"}
                    />
                    {pad(i + 1)} · {s.tab}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile counter */}
          <span className="pb-1 text-[11px] font-bold tracking-widest text-white/70 md:hidden">
            {pad(index + 1)}/{pad(count)}
          </span>

          {/* Prev / pause / next */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 active:scale-95"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
              aria-pressed={userPaused}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 active:scale-95 sm:flex"
            >
              {userPaused ? <Play size={17} /> : <Pause size={17} />}
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 active:scale-95"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
