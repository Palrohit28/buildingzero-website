"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-800 px-8 py-20 text-center shadow-[0_20px_60px_rgba(4,120,87,0.35)] sm:px-16 sm:py-24"
        >
          {/* soft glow */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300/30 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-[360px] w-[360px] translate-x-1/3 translate-y-1/3 rounded-full bg-white/10 blur-3xl" />
          </div>

          {/* glass highlight overlay */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent" />

          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative mb-5 block text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100"
          >
            Start the Conversation
          </motion.span>

          <motion.h2
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative mx-auto max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
          >
            Build a Sustainability Strategy Grounded in Science
          </motion.h2>

          <motion.p
            custom={0.2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative mx-auto mt-6 max-w-2xl text-base leading-relaxed text-emerald-50 sm:text-lg"
          >
            Building Zero Consultants partners with organizations to translate
            sustainability ambitions into practical, evidence-based action. We&apos;d
            welcome the opportunity to understand your goals and explore how we
            can help.
          </motion.p>

          <motion.div
            custom={0.3}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.a
              href="#contact"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-emerald-800 shadow-[0_8px_30px_rgba(15,23,42,0.15)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.25)]"
            >
              Let&apos;s Talk
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </motion.a>

            <motion.a
              href="#services"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/20"
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              Explore Our Services
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
