"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Brain, Rocket, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { education } from "@/data/portfolio";

const highlights = [
  { icon: GraduationCap, label: "B.Tech CSE", detail: "2023–2027 · CGPA 8.1", color: "from-violet-500 to-indigo-500" },
  { icon: Code2, label: "700+ DSA Problems", detail: "LeetCode · GFG · Codeforces", color: "from-emerald-500 to-teal-500" },
  { icon: Rocket, label: "Full-Stack Dev", detail: "Next.js · Node.js · Supabase", color: "from-orange-500 to-rose-500" },
  { icon: Brain, label: "Learning AI/ML", detail: "LLMs · Scikit-learn · Agents", color: "from-cyan-500 to-sky-500" },
];

export function About() {
  return (
    <section id="about" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-inner">
        <SectionHeader title="About Me" />

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex", justifyContent: "center", gap: "3rem",
            marginBottom: "3rem", textAlign: "center", flexWrap: "wrap",
          }}
        >
          {[
            { v: "700+", l: "Problems" },
            { v: "3+", l: "Projects" },
            { v: "50+", l: "Contests" },
          ].map((s) => (
            <div key={s.l}>
              <p className="gradient-text" style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1, marginBottom: "4px" }}>{s.v}</p>
              <p style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>{s.l}</p>
            </div>
          ))}
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ textAlign: "center", maxWidth: "540px", margin: "0 auto 3.5rem" }}
        >
          <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--text-secondary)" }}>
            B.Tech CSE student at G.L. Bajaj ITM with a strong grip on{" "}
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>Data Structures & Algorithms</strong>{" "}
            and full-stack development. Currently diving into{" "}
            <span style={{ color: "var(--accent-primary)" }}>AI & Machine Learning</span>.
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px", marginTop: "10px" }}>
            <MapPin size={12} style={{ color: "var(--text-muted)" }} />
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Greater Noida, India</span>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "12px",
          marginBottom: "3.5rem",
        }}>
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="card"
              style={{ padding: "22px 20px", textAlign: "center" }}
            >
              <div
                className={`icon-pill bg-gradient-to-br ${h.color}`}
                style={{ width: "40px", height: "40px", margin: "0 auto 12px" }}
              >
                <h.icon size={18} color="white" />
              </div>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>{h.label}</p>
              <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{h.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <p style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "center", color: "var(--text-muted)", marginBottom: "16px" }}>
          Education
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "640px", margin: "0 auto" }}>
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
                gap: "8px", padding: "14px 18px", borderRadius: "12px",
                background: "var(--bg-card)", border: "1px solid var(--border-color)",
              }}
            >
              <div>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{edu.degree}</p>
                <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{edu.institution}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--accent-tertiary)" }}>{edu.grade}</span>
                <span style={{
                  fontSize: "11px", padding: "2px 8px", borderRadius: "6px",
                  background: "rgba(99,102,241,0.08)", color: "var(--accent-primary)",
                }}>{edu.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
