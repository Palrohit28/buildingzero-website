"use client";

import { motion, type Variants } from "framer-motion";
import { Layers, FlaskConical, Target, Handshake } from "lucide-react";

const features = [
  {
    title: "Integrated Sustainability Consulting",
    description:
      "End-to-end solutions across strategy, reporting, and operations rather than isolated services.",
    icon: Layers,
  },
  {
    title: "Science-Based Approach",
    description:
      "Technical expertise and evidence-based methodologies underpin every recommendation.",
    icon: FlaskConical,
  },
  {
    title: "Practical Implementation",
    description:
      "Solutions shaped for real operational and financial constraints your team can act on.",
    icon: Target,
  },
  {
    title: "Long-Term Partnership",
    description:
      "Ongoing collaboration that evolves alongside your sustainability journey.",
    icon: Handshake,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28 md:py-36">
      {/* subtle ambient gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-slate-100/60 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Left column */}
        <motion.div
          className="flex flex-col justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700"
          >
            Why Building Zero
          </motion.span>

          <motion.h2
            custom={0.1}
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
          >
            Why organizations choose Building Zero for sustainability and ESG
            transformation.
          </motion.h2>

          <motion.p
            custom={0.2}
            variants={fadeUp}
            className="mt-8 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            We combine technical rigor with practical judgment, helping
            organizations move past compliance checkboxes toward strategies
            that hold up to scrutiny and deliver lasting value. Every
            engagement is built on data integrity, recognized standards, and
            a genuine understanding of your operating context.
          </motion.p>
        </motion.div>

        {/* Right column */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col rounded-2xl border border-white/60 bg-white/50 p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
              >
                {/* glass highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex h-full flex-col">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shadow-inner transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>

                  <h3 className="mt-6 text-base font-semibold tracking-tight text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
