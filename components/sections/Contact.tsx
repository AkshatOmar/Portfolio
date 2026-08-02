"use client";

import { motion } from "framer-motion";
import { Mail, FileText, Code2, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { SectionHeader } from "@/components/common/SectionHeader";
import { personalInfo } from "@/data/portfolio";

const LINKS = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: "linear-gradient(135deg,#f43f5e,#e11d48)" },
  { icon: GithubIcon, label: "GitHub", value: "AkshatOmar", href: personalInfo.github, color: "linear-gradient(135deg,#334155,#1e293b)" },
  { icon: LinkedinIcon, label: "LinkedIn", value: "akshat-omar", href: personalInfo.linkedin, color: "linear-gradient(135deg,#0ea5e9,#2563eb)" },
  { icon: Code2, label: "LeetCode", value: "lordakshat", href: personalInfo.leetcode, color: "linear-gradient(135deg,#f59e0b,#d97706)" },
  { icon: FileText, label: "Resume", value: "View / Download ↗", href: personalInfo.resume, color: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
];

export function Contact() {
  return (
    <section id="contact" style={{ background: "var(--bg-primary)" }}>
      <div className="section-inner-narrow">
        <SectionHeader title="Get In Touch" subtitle="Open to internships, collaborations & exciting work" />

        {/* Status */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "2.5rem" }}
        >
          <MapPin size={12} style={{ color: "var(--text-muted)" }} />
          <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>Greater Noida, India</span>
          <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>·</span>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "5px",
            fontSize: "12px", padding: "3px 10px", borderRadius: "99px",
            background: "rgba(16,185,129,0.08)", color: "#34d399", border: "1px solid rgba(16,185,129,0.15)",
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", animation: "blink 1s step-end infinite" }} />
            Available now
          </span>
        </motion.div>

        {/* Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ x: 6 }}
              className="card"
              style={{
                display: "flex", alignItems: "center", gap: "16px", padding: "16px 20px",
                textDecoration: "none", cursor: "pointer", borderRadius: "14px",
              }}
            >
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                background: link.color, display: "flex", alignItems: "center", justifyContent: "center",
                transition: "transform 0.2s",
              }}>
                <link.icon size={18} color="white" />
              </div>
              <p style={{ flex: 1, fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{link.label}</p>
              <span style={{ fontSize: "13px", color: "var(--text-muted)", textAlign: "right" }}>{link.value}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
