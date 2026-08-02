"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Trophy, GraduationCap, Rocket, BookOpen, Shield, Database } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { achievements, certifications } from "@/data/portfolio";
import { useCountUp } from "@/hooks/useCountUp";

const ICON_MAP: Record<string, React.ElementType> = {
  Code2, Trophy, GraduationCap, Rocket, BookOpen, Shield, Database,
};

function isDecimalStat(stat: string) { return /[0-9]+\.[0-9]+/.test(stat); }
function parseStatNumber(stat: string) {
  const match = stat.match(/[0-9]+\.?[0-9]*/);
  return match ? parseFloat(match[0]) : 0;
}

function StatCard({ stat, label, icon, index }: { stat: string; label: string; icon: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isDecimal = isDecimalStat(stat);
  const count = useCountUp(isDecimal ? 0 : parseStatNumber(stat), 1600, inView);
  const suffix = stat.replace(/[0-9.]/g, "");
  const Icon = ICON_MAP[icon] || Code2;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -3 }}
      className="card"
      style={{ padding: "28px 20px", textAlign: "center" }}
    >
      <div style={{
        width: "44px", height: "44px", borderRadius: "12px", margin: "0 auto 16px",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)",
      }}>
        <Icon size={20} style={{ color: "var(--accent-primary)" }} />
      </div>
      <p className="gradient-text" style={{ fontSize: "1.75rem", fontWeight: 800, lineHeight: 1, marginBottom: "6px" }}>
        {isDecimal ? (inView ? stat : "0") : `${inView ? count : 0}${suffix}`}
      </p>
      <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{label}</p>
    </motion.div>
  );
}

export function Achievements() {
  return (
    <section id="achievements" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-inner">
        <SectionHeader title="Achievements" />

        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginBottom: "3.5rem" }}>
          {achievements.map((a, i) => (
            <StatCard key={a.label} stat={a.stat} label={a.label} icon={a.icon} index={i} />
          ))}
        </div>

        {/* Certifications */}
        <p style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "center", color: "var(--text-muted)", marginBottom: "16px" }}>
          Certifications
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px", marginBottom: "2.5rem" }}>
          {certifications.map((cert, i) => {
            const Icon = ICON_MAP[cert.icon] || BookOpen;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="card"
                style={{ padding: "16px", display: "flex", alignItems: "center", gap: "14px" }}
              >
                <div style={{
                  width: "38px", height: "38px", borderRadius: "10px", flexShrink: 0,
                  background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={16} color="white" />
                </div>
                <div>
                  <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>{cert.title}</p>
                  <p style={{ fontSize: "12px", color: "var(--accent-primary)" }}>{cert.issuer}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CP Note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            padding: "20px 28px", borderRadius: "14px", textAlign: "center",
            background: "rgba(99,102,241,0.04)", border: "1px solid rgba(99,102,241,0.12)",
          }}
        >
          <Trophy size={22} style={{ color: "#fbbf24", margin: "0 auto 8px" }} />
          <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>Competitive Programming</p>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            700+ problems · 50+ contests · LeetCode · GFG · Codeforces · CodeChef
          </p>
        </motion.div>
      </div>
    </section>
  );
}
