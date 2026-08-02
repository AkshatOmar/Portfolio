"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Network } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" style={{ background: "var(--bg-primary)" }}>
      <div className="section-inner-narrow">
        <SectionHeader title="Experience" subtitle="Professional internships & real-world learning" />

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="card"
              style={{ padding: "28px" }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0,
                    background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Network size={20} style={{ color: "var(--accent-primary)" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "2px" }}>{exp.role}</p>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--accent-primary)" }}>{exp.company}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: "5px",
                    fontSize: "12px", padding: "4px 10px", borderRadius: "6px", fontWeight: 500,
                    background: "rgba(99,102,241,0.08)", color: "var(--accent-primary)",
                  }}>
                    <Calendar size={11} /> {exp.period}
                  </span>
                  <span style={{
                    fontSize: "12px", padding: "4px 10px", borderRadius: "6px", fontWeight: 500,
                    background: "rgba(16,185,129,0.08)", color: "#34d399",
                  }}>
                    {exp.type}
                  </span>
                </div>
              </div>

              {/* Bullets */}
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
                {exp.description.map((pt, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", lineHeight: 1.65, color: "var(--text-secondary)" }}>
                    <CheckCircle2 size={14} style={{ color: "var(--accent-primary)", flexShrink: 0, marginTop: "3px" }} />
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Skills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {exp.skills.map((sk) => (
                  <span key={sk} style={{
                    fontSize: "12px", padding: "3px 10px", borderRadius: "6px", fontWeight: 500,
                    background: "rgba(6,182,212,0.07)", color: "#22d3ee", border: "1px solid rgba(6,182,212,0.15)",
                  }}>
                    {sk}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Open to work */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{
              padding: "24px", borderRadius: "16px", textAlign: "center",
              border: "1px dashed rgba(99,102,241,0.2)", background: "rgba(99,102,241,0.02)",
            }}
          >
            <Briefcase size={20} style={{ color: "rgba(99,102,241,0.4)", margin: "0 auto 10px" }} />
            <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "4px" }}>Open to New Opportunities</p>
            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>Seeking internships in software engineering</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
