"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { useScrollSpy } from "@/hooks/useScrollSpy";

const NAV_LINKS = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Experience", href: "experience" },
  { label: "Achievements", href: "achievements" },
  { label: "Contact", href: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useScrollSpy(NAV_LINKS.map((l) => l.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Full-width translucent strip on scroll */}
        <div
          className="transition-all duration-500"
          style={{
            background: scrolled ? "rgba(10, 15, 30, 0.82)" : "transparent",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
          }}
        >
          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "0 2rem",
              height: "64px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <motion.button
              onClick={() => scrollTo("home")}
              whileHover={{ opacity: 0.75 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Go to top"
              style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer" }}
            >
              <div style={{
                width: "28px", height: "28px", borderRadius: "7px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Code2 size={14} color="white" strokeWidth={2.5} />
              </div>
              <span style={{
                fontWeight: 700, fontSize: "15px", letterSpacing: "-0.01em",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>
                Akshat Omar
              </span>
            </motion.button>

            {/* Desktop Nav — pill container */}
            <nav
              className="hidden md:flex"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "100px",
                padding: "5px",
                gap: "2px",
                alignItems: "center",
              }}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    style={{
                      position: "relative",
                      padding: "6px 14px",
                      borderRadius: "100px",
                      fontSize: "13px",
                      fontWeight: isActive ? 600 : 500,
                      border: "none",
                      cursor: "pointer",
                      background: "none",
                      color: isActive ? "#f1f5f9" : "#64748b",
                      transition: "color 0.2s",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        style={{
                          position: "absolute", inset: 0, borderRadius: "100px",
                          background: "rgba(99,102,241,0.18)",
                          border: "1px solid rgba(99,102,241,0.25)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span style={{ position: "relative", zIndex: 1 }}>{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <ThemeToggle />
              <a
                href="https://drive.google.com/file/d/1btRLMJUOP_yiJUhjnatPjzskReZbN8zl/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex"
                style={{
                  alignItems: "center", gap: "5px",
                  padding: "7px 16px", borderRadius: "8px",
                  fontSize: "13px", fontWeight: 600, color: "white",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  textDecoration: "none", transition: "opacity 0.2s",
                  letterSpacing: "0.01em",
                }}
                onMouseOver={e => (e.currentTarget.style.opacity = "0.85")}
                onMouseOut={e => (e.currentTarget.style.opacity = "1")}
              >
                Resume
                <ArrowUpRight size={13} />
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden"
                style={{
                  padding: "8px", borderRadius: "8px",
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
                  cursor: "pointer", color: "#94a3b8",
                }}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: "fixed", inset: 0, zIndex: 30, background: "rgba(0,0,0,0.6)" }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              style={{
                position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 40,
                width: "260px",
                background: "rgba(10,15,30,0.98)",
                backdropFilter: "blur(20px)",
                borderLeft: "1px solid rgba(255,255,255,0.06)",
                paddingTop: "80px", paddingBottom: "32px",
                paddingLeft: "20px", paddingRight: "20px",
                display: "flex", flexDirection: "column", gap: "4px",
              }}
            >
              {NAV_LINKS.map((link, i) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => scrollTo(link.href)}
                    style={{
                      textAlign: "left", padding: "10px 14px", borderRadius: "8px",
                      fontSize: "14px", fontWeight: 500, border: "none", cursor: "pointer",
                      background: isActive ? "rgba(99,102,241,0.12)" : "transparent",
                      color: isActive ? "#a5b4fc" : "#64748b",
                      transition: "all 0.15s",
                    }}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
              <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <a
                  href="https://drive.google.com/file/d/1btRLMJUOP_yiJUhjnatPjzskReZbN8zl/view?usp=sharing"
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    display: "block", textAlign: "center", padding: "11px 16px", borderRadius: "8px",
                    fontSize: "14px", fontWeight: 600, color: "white",
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    textDecoration: "none",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  Resume ↗
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
