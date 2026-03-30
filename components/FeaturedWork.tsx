"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    id: 1,
    slug: "koplai-ai",
    title: "Koplai AI",
    tags: ["Branding", "Web Design & Dev", "IA"],
    color: "#0d0618",
    accent: "#7c3aed",
    size: "large",
    cover: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/capas/CAPA-KOPLAI.png",
  },
  {
    id: 2,
    slug: "codorna",
    title: "Codorna",
    tags: ["Branding", "Identidade Visual"],
    color: "#050f08",
    accent: "#22c55e",
    size: "small",
    cover: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/capas/CAPA-CODORNA.png",
  },
  {
    id: 3,
    slug: "beautydesk",
    title: "BeautyDesk",
    tags: ["Branding", "Web Design & Dev"],
    color: "#1a0812",
    accent: "#ec4899",
    size: "full",
    cover: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/capas/CAPA-BEAUTYDESK.png",
  },
  {
    id: 4,
    slug: "youh",
    title: "Youh",
    tags: ["Branding", "Identidade Visual", "Motion"],
    color: "#120800",
    accent: "#f97316",
    size: "third",
    cover: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/capas/CAPA-YOUH.png",
  },
];

function ProjectCard({
  project,
  delay = 0,
}: {
  project: (typeof projects)[0];
  delay?: number;
}) {
  return (
    <Link href={`/projetos/${project.slug}`} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay }}
        className="relative overflow-hidden group cursor-pointer h-full"
        style={{ borderRadius: "12px", minHeight: "320px", background: project.color }}
      >
        {/* Cover image */}
        {project.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.cover}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        {/* Bottom gradient */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(rgba(0,0,0,0) 30%, rgba(0,0,0,0.75) 100%)" }}
        />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex flex-wrap gap-2 mb-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] uppercase px-[10px] py-[5px] rounded-[5px]"
                style={{
                  background: "rgba(251,249,245,0.15)",
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  letterSpacing: "0.06em",
                  color: "#fbf9f5",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <h3
            className="text-[20px] font-normal text-[#fbf9f5] group-hover:text-[#f47855] transition-colors duration-200"
            style={{ fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif" }}
          >
            {project.title}
          </h3>
        </div>

      </motion.div>
    </Link>
  );
}

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="py-20 px-4 sm:px-12"
      style={{ background: "#fbf9f5" }}
    >
      <div className="max-w-[1457px] mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            className="text-[clamp(36px,5vw,60px)] font-medium leading-[1.1]"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              color: "#0a0a0a",
              letterSpacing: "-0.025em",
            }}
          >
            Projetos em{" "}
            <span
              style={{
                fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              destaque
            </span>{" "}↓
          </motion.h2>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="#"
            className="hidden sm:block text-[14px] uppercase hover:text-[#f47855] transition-colors pb-1"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.04em",
              color: "#0a0a0a",
              borderBottom: "1px solid currentColor",
            }}
          >
            Ver todos →
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Row 1: large + small */}
          <div
            className="md:col-span-1"
            style={{ minHeight: "380px" }}
          >
            <ProjectCard project={projects[0]} delay={0} />
          </div>
          <div className="md:col-span-1" style={{ minHeight: "380px" }}>
            <ProjectCard project={projects[1]} delay={0.05} />
          </div>

          {/* Row 2: full width */}
          <div className="md:col-span-2" style={{ minHeight: "360px" }}>
            <ProjectCard project={projects[2]} delay={0.1} />
          </div>

          {/* Row 3: 2 columns */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.slice(3).map((project, i) => (
              <div key={project.slug} style={{ minHeight: "280px" }}>
                <ProjectCard project={project} delay={0.15 + i * 0.05} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
