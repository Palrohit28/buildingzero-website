"use client";

import { useRef } from "react";
import Link from "next/link";
import { Manrope } from "next/font/google";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Global Clients" },
  { value: "15+", label: "Countries Served" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (delay: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.6, delay, ease: "easeInOut" },
  }),
};

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20, mass: 0.6 });
  const illustrationX = useTransform(springX, [-1, 1], [-14, 14]);
  const illustrationY = useTransform(springY, [-1, 1], [-14, 14]);
  const glowX = useTransform(springX, [-1, 1], [-30, 30]);
  const glowY = useTransform(springY, [-1, 1], [-30, 30]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const bounds = sectionRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
    mouseX.set(relativeX * 2);
    mouseY.set(relativeY * 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${manrope.className} relative flex min-h-screen w-full items-center overflow-hidden bg-white pt-24`}
    >
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_12%_15%,rgba(16,185,129,0.07),transparent),radial-gradient(ellipse_60%_50%_at_92%_85%,rgba(20,23,26,0.05),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 py-16 lg:grid-cols-2 lg:gap-12 lg:px-10">
        {/* ---------------- Left column ---------------- */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative z-10 max-w-xl"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-4 py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-emerald-700">
              TRUSTED ESG &amp; NET ZERO CONSULTANTS
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-7 text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-[3.25rem] lg:text-[3.6rem]"
          >
            Accelerating the Journey to{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Net Zero
            </span>
            .
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-[16px] font-medium leading-relaxed text-slate-500 sm:text-[17px]"
          >
            Building Zero Consultants partners with organizations to create
            measurable ESG strategies, carbon accounting systems, and
            sustainability roadmaps that deliver real business value.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link href="/contact" className="group">
              <motion.span
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-7 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.5)] transition-colors duration-300 group-hover:bg-emerald-600 group-focus-visible:outline-none group-focus-visible:ring-2 group-focus-visible:ring-offset-2 group-focus-visible:ring-emerald-500"
              >
                Book a Discovery Call
              </motion.span>
            </Link>

            <Link href="/services" className="group">
              <motion.span
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-slate-900 shadow-[0_6px_20px_-12px_rgba(15,23,42,0.25)] transition-colors duration-300 group-hover:border-emerald-300 group-hover:text-emerald-700 group-focus-visible:outline-none group-focus-visible:ring-2 group-focus-visible:ring-offset-2 group-focus-visible:ring-emerald-500"
              >
                Explore Services
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>

        {/* ---------------- Right column ---------------- */}
        <div className="relative z-10 flex items-center justify-center">
          <motion.div
            style={{
              x: illustrationX,
              y: illustrationY,
            }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-full max-w-[560px] rounded-[2.5rem] border border-slate-100 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 p-6 shadow-[0_40px_90px_-32px_rgba(15,23,42,0.18)] sm:p-10"
          >
            <motion.div
              aria-hidden="true"
              style={{ x: glowX, y: glowY }}
              className="pointer-events-none absolute -inset-10 rounded-[3rem] bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.14),transparent_65%)]"
            />

            <svg
              viewBox="0 0 480 480"
              className="relative h-full w-full"
              role="img"
              aria-label="Abstract illustration of concentric growth rings, a rising skyline, and an energy curve symbolizing carbon reduction and sustainable architecture"
            >
              <defs>
                <linearGradient id="bz-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#0F766E" />
                </linearGradient>
                <linearGradient id="bz-building" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#0F172A" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="bz-curve" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>
                <radialGradient id="bz-glow" cx="50%" cy="45%" r="60%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="240" cy="230" r="200" fill="url(#bz-glow)" />

              {[170, 140, 108, 76].map((r, i) => (
                <motion.circle
                  key={r}
                  cx="240"
                  cy="230"
                  r={r}
                  fill="none"
                  stroke="url(#bz-ring)"
                  strokeWidth={1.4}
                  strokeOpacity={0.55 - i * 0.08}
                  strokeDasharray="4 7"
                  initial="hidden"
                  animate="visible"
                  custom={0.3 + i * 0.15}
                  variants={drawPath}
                />
              ))}

              <motion.path
                d="M120 340 L120 260 L150 260 L150 220 L180 220 L180 280 L210 280 L210 190 L240 190 L240 300 L270 300 L270 240 L300 240 L300 275 L330 275 L330 210 L360 210 L360 340 Z"
                fill="url(#bz-building)"
                initial="hidden"
                animate="visible"
                custom={0.9}
                variants={drawPath}
              />

              <motion.path
                d="M96 300 C 160 300, 170 200, 220 190 C 270 180, 280 120, 360 96"
                fill="none"
                stroke="url(#bz-curve)"
                strokeWidth={2.5}
                strokeLinecap="round"
                initial="hidden"
                animate="visible"
                custom={1.1}
                variants={drawPath}
              />

              {[
                { cx: 96, cy: 300 },
                { cx: 220, cy: 190 },
                { cx: 360, cy: 96 },
              ].map((node, i) => (
                <motion.circle
                  key={`${node.cx}-${node.cy}`}
                  cx={node.cx}
                  cy={node.cy}
                  r={6}
                  fill="#10B981"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 1, scale: 1, y: [0, -8, 0] }
                  }
                  transition={{
                    scale: { duration: 0.5, delay: 1.6 + i * 0.15 },
                    opacity: { duration: 0.5, delay: 1.6 + i * 0.15 },
                    y: {
                      duration: 3 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2 + i * 0.2,
                    },
                  }}
                />
              ))}
            </svg>
          </motion.div>

          {/* ---------------- Floating glass cards ---------------- */}
          {STATS.map((stat, i) => {
            const positions = [
              "left-[-1rem] top-8 sm:left-[-2rem]",
              "right-[-0.5rem] top-1/2 -translate-y-1/2 sm:right-[-2.25rem]",
              "left-6 bottom-2 sm:left-4",
            ];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16, scale: 0.94 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 1, y: [0, -10, 0], scale: 1 }
                }
                transition={{
                  opacity: { duration: 0.6, delay: 1.1 + i * 0.15 },
                  scale: { duration: 0.6, delay: 1.1 + i * 0.15 },
                  y: {
                    duration: 4 + i * 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.4 + i * 0.2,
                  },
                }}
                className={`absolute z-20 w-[9.5rem] rounded-2xl border border-white/60 bg-white/70 p-4 shadow-[0_20px_40px_-16px_rgba(15,23,42,0.25)] backdrop-blur-xl ${positions[i]}`}
              >
                <p className="text-xl font-extrabold tracking-tight text-slate-900">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold tracking-[0.03em] text-slate-500">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;