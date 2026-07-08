"use client";

import { motion, type Variants } from "framer-motion";
import { Leaf, Calculator, Map } from "lucide-react";

const cards = [
  {
    title: "ESG Strategy",
    description:
      "Aligning governance, environmental, and social priorities with long-term business value.",
    icon: Leaf,
  },
  {
    title: "Carbon Accounting",
    description:
      "Precise measurement and reporting of emissions across Scope 1, 2, and 3 activities.",
    icon: Calculator,
  },
  {
    title: "Net Zero Roadmaps",
    description:
      "Structured, milestone-driven pathways that turn climate commitments into results.",
    icon: Map,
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

export default function About() {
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
            Who We Are
          </motion.span>

          <motion.h2
            custom={0.1}
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
          >
            Helping Organizations Build a Sustainable Future
          </motion.h2>

          <motion.p
            custom={0.2}
            variants={fadeUp}
            className="mt-8 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Building Zero partners with forward-thinking organizations to
            navigate the complexities of climate action. We combine rigorous
            analysis with pragmatic strategy, helping leadership teams
            translate sustainability ambition into measurable, board-ready
            outcomes.
          </motion.p>

          <motion.p
            custom={0.3}
            variants={fadeUp}
            className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            From carbon measurement to full net zero transformation, our
            approach is grounded in data, tailored to industry, and built to
            withstand scrutiny — giving our clients the clarity and
            credibility to lead in a low-carbon economy.
          </motion.p>
        </motion.div>

        {/* Right column */}
        <div className="flex flex-col justify-center gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl border border-white/60 bg-white/50 p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
              >
                {/* glass highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex items-start gap-5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shadow-inner transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
