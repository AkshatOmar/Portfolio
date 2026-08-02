"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55 }}
      style={{ textAlign: "center", marginBottom: "3rem" }}
    >
      <h2
        className="gradient-text"
        style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: subtitle ? "10px" : 0 }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontSize: "14px", color: "var(--text-muted)", maxWidth: "400px", margin: "0 auto" }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
