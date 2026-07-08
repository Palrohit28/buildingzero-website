"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Mail } from "lucide-react";

// Lucide-react has removed brand/logo icons (LinkedIn, Twitter, etc.) from
// its exports in recent versions, since these are trademarked logos rather
// than generic icons. A lightweight inline SVG is used here instead so the
// component doesn't depend on an external brand-icon package.
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.114 20.452H3.558V9h3.556v11.452z" />
    </svg>
  );
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "ESG Strategy",
  "Carbon Accounting",
  "Net Zero Roadmaps",
  "Life Cycle Assessment",
  "GHG Inventory",
  "Sustainability Reporting",
];

export default function Footer() {
  return (
    <footer className="relative bg-[#14171A] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {/* Column 1 */}
          <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold tracking-tight text-white">
              Building Zero Consultants
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Helping organizations build measurable sustainability strategies,
              carbon accounting systems, and net-zero roadmaps.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:contact@buildingzero.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Column 2 */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold tracking-wide text-white">
              Our Services
            </h4>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-white/60 transition-colors duration-300 hover:text-white">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold tracking-wide text-white">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href="mailto:contact@buildingzero.com"
                  className="transition-colors duration-300 hover:text-white"
                >
                  contact@buildingzero.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="transition-colors duration-300 hover:text-white"
                >
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="leading-relaxed">Address Placeholder</li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-xs text-white/40 sm:text-left">
              © 2026 Building Zero Consultants. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-xs text-white/40 transition-colors duration-300 hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-use"
                className="text-xs text-white/40 transition-colors duration-300 hover:text-white"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
