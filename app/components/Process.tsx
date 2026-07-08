"use client";

import { motion, type Variants } from "framer-motion";
import {
  Search,
  ClipboardCheck,
  Ruler,
  Settings,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the client's goals, sustainability challenges, and context.",
    icon: Search,
  },
  {
    number: "02",
    title: "Assess",
    description:
      "Evaluate current performance, opportunities, and environmental impact.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Strategize",
    description:
      "Develop practical sustainability and decarbonization strategies.",
    icon: Ruler,
  },
  {
    number: "04",
    title: "Implement",
    description:
      "Support execution through technical guidance, tools, and collaboration.",
    icon: Settings,
  },
  {
    number: "05",
    title: "Measure & Improve",
    description:
      "Track progress, measure impact, and continuously improve outcomes.",
    icon: TrendingUp,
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

const stepReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28 md:py-36">
      {/* subtle ambient gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-slate-100/60 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="mb-5 block text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700"
          >
            How We Work
          </motion.span>

          <motion.h2
            custom={0.1}
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
          >
            Our Process
          </motion.h2>

          <motion.p
            custom={0.2}
            variants={fadeUp}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            A structured methodology that transforms sustainability ambition
            into measurable business impact.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto mt-24 max-w-3xl">
          {/* connector line */}
          <div
            aria-hidden="true"
            className="absolute left-7 top-3 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-emerald-200 via-emerald-200 to-transparent sm:block"
          />

          <div className="flex flex-col gap-14">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={stepReveal}
                  transition={{ delay: 0.1 * i }}
                  className="group relative flex items-start gap-6 sm:gap-8"
                >
                  {/* numbered circle */}
                  <div className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-emerald-100 bg-white/70 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-300 group-hover:scale-110">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-100">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-[10px] font-semibold tracking-tight text-white shadow-md">
                      {step.number}
                    </span>
                  </div>

                  {/* content card */}
                  <div className="relative flex-1 rounded-2xl border border-white/60 bg-white/50 p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-shadow duration-300 group-hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                    <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative">
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
