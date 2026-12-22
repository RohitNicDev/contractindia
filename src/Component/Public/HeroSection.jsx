import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RocketIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import image1 from "../../assets/IMG/image1.jpg";
import Consulting_service from "../../assets/IMG/Consulting_service.jpeg";
import Industrial_labservice from "../../assets/IMG/Industrial_labservice.jpeg";

const SLIDE_MS = 6000;

const slides = [
  {
    image: image1,
    badge: "Verified Contractors",
    title: "Hire Top Civil",
    accent: "Experts",
    desc: "Connect with 50,000+ verified EPC contractors, consultants, architects and engineers.",
  },
  // {
  //   image: Consulting_service,
  //   badge: "Consulting Services",
  //   title: "Expert Project",
  //   accent: "Consulting",
  //   desc: "Get support for DPR, estimation, project planning, approvals, tender documentation and compliance.",
  // },
  // {
  //   image: Industrial_labservice,
  //   badge: "Industrial Lab Services",
  //   title: "Certified Testing &",
  //   accent: "Inspection",
  //   desc: "Book NABL accredited labs for material testing, quality assurance and soil investigation across India.",
  // },
  {
    badge: "VERIFIED CONTRACTORS",
    title: "Hire Top Civil Experts",
    accent: "CONTRACTORS",

    objectPosition: "center",
    desc: "Connect with 50,000 plus verified EPC contractors, consultants, architects and engineers.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();
  const count = slides.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  useEffect(() => {
    if (count < 2 || paused) return;
    const t = setInterval(next, SLIDE_MS);
    return () => clearInterval(t);
  }, [count, paused, next]);

  const slide = slides[index];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#ffff] text-white "
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background slides: fade only */}
      <div className="absolute inset-0 flex justify-center">
        <div className="relative h-full w-[99%] max-w-[1740px]">
          <AnimatePresence initial={false}>
            <img
              src={slide.image}
              alt={slide.title}
              className="block h-full w-full object-cover"
            />
          </AnimatePresence>
        </div>

        {/* Readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/20 to-transparent" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#0a1628]/15 via-[#0a1628]/3 to-transparent" />
      </div>

      {/* Fixed height keeps layout stable on all devices */}
      <div className="relative z-10 flex h-[680px]  items-end">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              variants={container}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              className="max-w-xl"
            >
              <motion.span
                variants={item}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                {slide.badge}
              </motion.span>

              <motion.h1
                variants={item}
                className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              >
                {slide.title}{" "}
                <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-500 bg-clip-text text-transparent">
                  {slide.accent}
                </span>
              </motion.h1>

              <motion.p
                variants={item}
                className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                {slide.desc}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate("/register")}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-amber-500 to-amber-300 px-5 py-2.5 text-sm font-bold text-[#1a1206] shadow-lg shadow-amber-500/30 transition-transform hover:-translate-y-0.5"
            >
              Register Your Company
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Talk to an Expert
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      {count > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-[3%] top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md hover:bg-white/20"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-[3%] top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md hover:bg-white/20"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-7 bg-amber-400"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default HeroSection;
