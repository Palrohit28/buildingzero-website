"use client";

import { motion, type Variants } from "framer-motion";
import {
  Building2,
  Briefcase,
  Package,
  PartyPopper,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Buildings",
    description:
      "Assessing energy, water, waste, and indoor environment quality to guide retrofits and certifications toward net-zero building performance.",
    icon: Building2,
  },
  {
    title: "Businesses",
    description:
      "Building strong ESG foundations, measuring Scope 1, 2, and 3 emissions, and aligning with regulatory and investor expectations.",
    icon: Briefcase,
  },
  {
    title: "Products",
    description:
      "Assessing lifecycle impact and guiding products toward carbon-neutral and eco-label certification with circularity in mind.",
    icon: Package,
  },
  {
    title: "Events",
    description:
      "Measuring event carbon footprints and embedding sustainability frameworks that engage stakeholders and reduce impact.",
    icon: PartyPopper,
  },
  {
    title: "Training & Development",
    description:
      "Equipping teams with the knowledge and skills to champion sustainability and green practices across the organization.",
    icon: GraduationCap,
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

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28 md:py-36"
    >
      {/* subtle ambient gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-slate-100/60 blur-3xl" />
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
            What We Do
          </motion.span>

          <motion.h2
            custom={0.1}
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
          >
            Our Services
          </motion.h2>

          <motion.p
            custom={0.2}
            variants={fadeUp}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Helping organizations build resilient, measurable and
            future-ready sustainability strategies.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08 * (i % 3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col rounded-2xl border border-white/60 bg-white/50 p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
              >
                {/* glass highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex h-full flex-col">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shadow-inner transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-700"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      Learn more
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
