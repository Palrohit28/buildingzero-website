"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax: background drifts and scales slightly as user scrolls
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image with parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: easeOut }}
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero.jpg')" }}
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/90" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Massive BZC watermark with smooth fade-in */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.8, ease: easeOut, delay: 0.15 }}
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center will-change-transform"
      >
        <span
          className="font-serif text-[28vw] font-semibold leading-none tracking-tighter text-white/[0.055] sm:text-[24vw] lg:text-[20vw]"
          style={{ letterSpacing: "-0.045em" }}
        >
          BZC
        </span>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6 text-center sm:px-8 md:px-10"
      >
        {/* Eyebrow line */}
        <motion.p
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.35 }}
          className="mb-5 text-[11px] font-medium uppercase tracking-[0.4em] text-emerald-200/80 sm:mb-6 sm:text-xs md:text-sm"
        >
          Five Pillars. One Partner. Impact with Purpose.
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.55 }}
          className="font-serif text-[2.75rem] font-medium leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[6.5rem] lg:leading-[1.04]"
        >
          Accelerating the Journey
          <br className="hidden sm:block" /> to Net Zero
        </motion.h1>

        {/* Supporting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.75 }}
          className="mx-auto mt-7 max-w-md text-[15px] font-light leading-relaxed text-white/65 sm:mt-8 sm:max-w-xl sm:text-lg"
        >
          Building Zero Consultants partners with organizations to design and
          deliver credible, measurable pathways toward a sustainable future.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.95 }}
          className="mt-10 flex w-full flex-col items-center gap-4 sm:mt-12 sm:w-auto sm:flex-row sm:gap-6"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.035, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-medium tracking-wide text-black shadow-[0_0_0_0_rgba(255,255,255,0)] transition-shadow duration-500 ease-out hover:shadow-[0_8px_30px_-6px_rgba(255,255,255,0.35)] sm:w-auto sm:px-10"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span className="relative z-10">Book a Discovery Call</span>
          </motion.a>

          <motion.a
            href="#services"
            whileHover={{ scale: 1.035, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="group relative inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-8 py-4 text-sm font-medium tracking-wide text-white backdrop-blur-sm transition-colors duration-500 ease-out hover:border-white/60 hover:bg-white/10 sm:w-auto sm:px-10"
          >
            <span className="relative z-10">Explore Services</span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 1.8, ease: easeOut }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 sm:bottom-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex flex-col items-center gap-2 text-white/55"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.35em]">
            Scroll
          </span>
          <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
