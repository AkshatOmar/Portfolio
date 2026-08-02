"use client";

import { Mail, Code2, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-10 px-4 border-t"
      style={{ borderColor: "var(--border-color)", background: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 size={18} style={{ color: "var(--accent-primary)" }} />
          <span className="font-semibold gradient-text">Akshat Omar</span>
        </div>

        <p className="text-sm flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
          Made with <Heart size={14} fill="currentColor" style={{ color: "#ef4444" }} /> by Akshat Omar &copy; {year}
        </p>

        <div className="flex items-center gap-3">
          {[
            { href: personalInfo.github, icon: GithubIcon, label: "GitHub" },
            { href: personalInfo.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 rounded-lg glass glass-hover transition-all"
              style={{ color: "var(--text-secondary)" }}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
