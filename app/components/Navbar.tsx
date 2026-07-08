"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const navRef = useRef<HTMLElement>(null);

  // Scroll state — triggers the "compact + stronger blur/shadow" treatment
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: highlight the nav link for the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter((el): el is Element => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const handleLinkClick = (href: string) => {
    setActiveLink(href);
    setIsMobileOpen(false);
  };

  return (
    <motion.header
      ref={navRef}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 z-50 flex justify-center px-4"
      style={{ top: "20px" }}
    >
      <motion.nav
        animate={{
          paddingTop: isScrolled ? "10px" : "14px",
          paddingBottom: isScrolled ? "10px" : "14px",
          boxShadow: isScrolled
            ? "0 12px 40px -8px rgba(0,0,0,0.18), 0 2px 8px -2px rgba(0,0,0,0.08)"
            : "0 8px 24px -8px rgba(0,0,0,0.10), 0 1px 4px -1px rgba(0,0,0,0.04)",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-[1400px] rounded-[20px] border border-white/40 bg-white/70 px-5 backdrop-blur-xl transition-[backdrop-filter] duration-300 sm:px-6 ${
          isScrolled ? "backdrop-blur-2xl" : "backdrop-blur-xl"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo — Building Zero placeholder mark */}
          <a
            href="#home"
            onClick={() => handleLinkClick("#home")}
            className="flex items-center gap-2.5 shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-700 text-sm font-semibold tracking-tight text-white shadow-sm">
              B0
            </span>
            <span className="hidden text-[15px] font-semibold tracking-tight text-neutral-900 sm:block">
              Building Zero
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="group relative block px-4 py-2 text-[13.5px] font-medium text-neutral-600 transition-colors duration-200 hover:text-neutral-900"
                  >
                    {link.label}

                    {/* Hover underline */}
                    <span className="pointer-events-none absolute inset-x-4 bottom-1 h-[1.5px] origin-left scale-x-0 bg-neutral-400 transition-transform duration-300 ease-out group-hover:scale-x-100" />

                    {/* Active link indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-neutral-900/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={() => handleLinkClick("#contact")}
              className="relative inline-flex items-center justify-center overflow-hidden rounded-full bg-neutral-900 px-5 py-2.5 text-[13.5px] font-medium text-white shadow-sm transition-all duration-300 hover:shadow-md hover:brightness-110 active:scale-[0.97]"
            >
              Book a Discovery Call
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-800 transition-colors duration-200 hover:bg-neutral-900/[0.06] md:hidden"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={20} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={20} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-3 flex flex-col gap-1 border-t border-neutral-900/[0.06] pt-3">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04, ease: "easeOut" }}
                    className={`rounded-xl px-4 py-2.5 text-[14px] font-medium transition-colors duration-200 ${
                      activeLink === link.href
                        ? "bg-neutral-900/[0.06] text-neutral-900"
                        : "text-neutral-600 hover:bg-neutral-900/[0.04] hover:text-neutral-900"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}

                <motion.a
                  href="#contact"
                  onClick={() => handleLinkClick("#contact")}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: NAV_LINKS.length * 0.04, ease: "easeOut" }}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-neutral-900 px-5 py-3 text-[14px] font-medium text-white shadow-sm transition-all duration-300 active:scale-[0.97]"
                >
                  Book a Discovery Call
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </motion.header>
  );
}
