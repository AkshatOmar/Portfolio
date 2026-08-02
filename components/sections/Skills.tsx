"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { skills } from "@/data/portfolio";
import { useState } from "react";

type Category = keyof typeof skills;
const CATEGORIES = Object.keys(skills) as Category[];

const CAT_COLORS: Record<string, { bg: string; text: string }> = {
  Languages: { bg: "linear-gradient(135deg,#6366f1,#4f46e5)", text: "#a5b4fc" },
  Frontend: { bg: "linear-gradient(135deg,#06b6d4,#0284c7)", text: "#67e8f9" },
  Backend: { bg: "linear-gradient(135deg,#10b981,#059669)", text: "#6ee7b7" },
  Database: { bg: "linear-gradient(135deg,#f59e0b,#d97706)", text: "#fcd34d" },
  Tools: { bg: "linear-gradient(135deg,#f43f5e,#e11d48)", text: "#fda4af" },
  "Currently Learning": { bg: "linear-gradient(135deg,#a855f7,#7c3aed)", text: "#d8b4fe" },
};

export function Skills() {
  const [active, setActive] = useState<Category>("Languages");
  const color = CAT_COLORS[active];

  return (
    <section id="skills" style={{ background: "var(--bg-primary)" }}>
      <div className="section-inner">
        <SectionHeader title="Skills & Technologies" subtitle="Tools I work with every day" />

        {/* Category tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginBottom: "2.5rem" }}>
          {CATEGORIES.map((cat) => {
            const isActive = cat === active;
            return (
              <motion.button
                key={cat}
                onClick={() => setActive(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  position: "relative", padding: "6px 16px", borderRadius: "8px",
                  fontSize: "13px", fontWeight: 500, border: "none", cursor: "pointer",
                  background: isActive ? CAT_COLORS[cat].bg : "var(--bg-card)",
                  color: isActive ? "white" : "var(--text-muted)",
                  boxShadow: isActive ? "0 2px 12px rgba(99,102,241,0.25)" : "none",
                  transition: "all 0.2s",
                  outline: isActive ? "none" : "1px solid var(--border-color)",
                }}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Skills pills */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginBottom: "3rem" }}
        >
          {(skills[active] as string[]).map((skill) => (
            <motion.span
              key={skill}
              whileHover={{ scale: 1.06, y: -2 }}
              style={{
                padding: "8px 18px", borderRadius: "8px", fontSize: "14px", fontWeight: 600,
                background: `${color.text}12`,
                color: color.text,
                border: `1px solid ${color.text}25`,
                cursor: "default",
              }}
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>

        {/* Summary grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "10px" }}>
          {CATEGORIES.filter(c => c !== active).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: "14px 16px", borderRadius: "12px", textAlign: "left",
                background: "var(--bg-card)", border: "1px solid var(--border-color)",
                cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseOver={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.2)";
                (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-card-hover)";
              }}
              onMouseOut={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-color)";
                (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-card)";
              }}
            >
              <p style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: CAT_COLORS[cat].text, marginBottom: "2px" }}>{cat}</p>
              <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{(skills[cat] as string[]).length} technologies</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
