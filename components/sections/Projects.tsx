"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, TrendingDown, Users, Film, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { SectionHeader } from "@/components/common/SectionHeader";
import { projects } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ElementType> = {
  TrendingDown,
  Users,
  Film,
};

// All unique techs across all projects
const ALL_TECHS = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tech)))];

// Gradient placeholder visuals per project
function ProjectVisual({ color, icon, title }: { color: string; icon: string; title: string }) {
  const Icon = ICON_MAP[icon] || TrendingDown;
  return (
    <div
      className={`w-full h-48 bg-gradient-to-br ${color} flex items-center justify-center relative overflow-hidden`}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-12 translate-x-12" />
      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-10 -translate-x-8" />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
          <Icon size={36} color="white" strokeWidth={1.5} />
        </div>
        <span className="text-white/70 text-sm font-medium">{title}</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.tech.includes(activeFilter));

  return (
    <section id="projects" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-inner">
        <SectionHeader
          title="Projects"
          subtitle="Real-world applications built with modern technologies"
        />

        {/* Filter chips */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginBottom: "2.5rem" }}>
          {ALL_TECHS.map((tech) => (
            <motion.button
              key={tech}
              onClick={() => setActiveFilter(tech)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "6px 14px", borderRadius: "8px", fontSize: "12px", fontWeight: 500,
                border: "none", cursor: "pointer", transition: "all 0.2s",
                background: activeFilter === tech
                  ? "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))"
                  : "var(--bg-card)",
                color: activeFilter === tech ? "white" : "var(--text-muted)",
                outline: activeFilter === tech ? "none" : "1px solid var(--border-color)",
                boxShadow: activeFilter === tech ? "0 2px 12px rgba(99,102,241,0.25)" : "none",
              }}
            >
              {tech}
            </motion.button>
          ))}
        </div>

        {/* Project cards grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl overflow-hidden flex flex-col group"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                {/* Visual */}
                <div className="relative overflow-hidden">
                  <ProjectVisual
                    color={project.color}
                    icon={project.icon}
                    title={project.subtitle}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
                      aria-label={`${project.title} GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GithubIcon size={20} style={{ color: "white" }} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
                        aria-label={`${project.title} Live Demo`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={20} color="white" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-3">
                    <h3
                      className="text-lg font-bold mb-0.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium" style={{ color: "var(--accent-primary)" }}>
                      {project.subtitle}
                    </p>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-4 flex-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{
                          background: "rgba(99,102,241,0.1)",
                          color: "var(--accent-primary)",
                          border: "1px solid rgba(99,102,241,0.2)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium glass glass-hover transition-all"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <GithubIcon size={16} />
                      GitHub
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                        style={{
                          background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                        }}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : (
                      <div
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium glass opacity-50 cursor-not-allowed"
                        style={{ color: "var(--text-muted)" }}
                        title="Live demo not available"
                      >
                        <X size={16} />
                        No Demo
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
            style={{ color: "var(--text-muted)" }}
          >
            No projects match the selected filter.
          </motion.p>
        )}
      </div>
    </section>
  );
}
