import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects, getProjectBySlug } from "@/lib/projects";
import ProjectAnimations from "@/components/ProjectAnimations";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projeto não encontrado — Arke Studio" };
  }

  return {
    title: `${project.title} — Arke Studio`,
    description: project.shortDesc,
  };
}

export default async function ProjetoPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main style={{ background: "#fbf9f5" }}>
      <Navbar />

      {/* Header section */}
      <div className="pt-40 pb-16 px-6 sm:px-12">
        <div className="max-w-[1457px] mx-auto">
          {/* Back link */}
          <Link
            href="/#work"
            className="inline-flex items-center gap-1 mb-8 transition-colors duration-200 hover:text-[#f47855]"
            style={{
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: "rgba(10,10,10,0.45)",
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            }}
          >
            ← Projetos
          </Link>

          {/* Title */}
          <h1
            className="mb-10"
            style={{
              fontSize: "clamp(48px, 7vw, 96px)",
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              color: "#0a0a0a",
              lineHeight: 1.0,
            }}
          >
            {project.title}
          </h1>

          {/* 2-column meta grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {/* Left: description + tags */}
            <div>
              <p
                className="mb-6"
                style={{
                  fontSize: "18px",
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  color: "rgba(10,10,10,0.6)",
                  lineHeight: 1.6,
                }}
              >
                {project.shortDesc}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full"
                    style={{
                      border: "1px solid rgba(0,0,0,0.15)",
                      padding: "4px 12px",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                      color: "rgba(10,10,10,0.65)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: metadata table */}
            <div
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              }}
            >
              <div
                className="flex items-center justify-between py-4"
                style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
              >
                <span
                  style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", color: "rgba(10,10,10,0.4)" }}
                >
                  Cliente
                </span>
                <span style={{ fontSize: "15px", color: "#0a0a0a" }}>{project.client}</span>
              </div>
              <div
                className="flex items-center justify-between py-4"
                style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
              >
                <span
                  style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", color: "rgba(10,10,10,0.4)" }}
                >
                  Ano
                </span>
                <span style={{ fontSize: "15px", color: "#0a0a0a" }}>{project.year}</span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span
                  style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", color: "rgba(10,10,10,0.4)" }}
                >
                  Link
                </span>
                <a
                  href={`https://${project.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-[#f47855]"
                  style={{ fontSize: "15px", color: "#0a0a0a" }}
                >
                  {project.link} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width mockup panel */}
      <div className="px-4 sm:px-6">
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: "16px",
            minHeight: "560px",
            background: project.color,
          }}
        >
          {/* Gradient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 50% 110%, ${project.accent}40 0%, transparent 70%)`,
            }}
          />

          {/* Geometric SVG decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-15">
            <svg width="100%" height="100%" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
              <circle cx="100" cy="100" r="180" fill="none" stroke={project.accent} strokeWidth="1" />
              <circle cx="1100" cy="460" r="220" fill="none" stroke={project.accent} strokeWidth="1" />
              <line x1="0" y1="280" x2="1200" y2="280" stroke={project.accent} strokeWidth="0.5" strokeDasharray="8 12" />
              <rect x="520" y="80" width="160" height="160" fill="none" stroke={project.accent} strokeWidth="0.8" transform="rotate(20 600 160)" />
              <circle cx="600" cy="280" r="120" fill="none" stroke={project.accent} strokeWidth="0.5" />
            </svg>
          </div>

          {/* Large watermark */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
            style={{ opacity: 0.04 }}
          >
            <span
              style={{
                fontSize: "clamp(80px, 18vw, 220px)",
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                color: "#fbf9f5",
                whiteSpace: "nowrap",
              }}
            >
              {project.title}
            </span>
          </div>

          {/* Fake browser chrome */}
          <div className="relative z-10 p-4 sm:p-8 flex flex-col h-full" style={{ minHeight: "560px" }}>
            {/* Browser chrome bar */}
            <div
              className="flex items-center gap-2 px-4 py-3 mb-6 rounded-[8px]"
              style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(8px)" }}
            >
              {/* Traffic lights */}
              <div className="flex items-center gap-[6px]">
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
              </div>
              {/* URL bar */}
              <div
                className="flex-1 ml-4 rounded-[5px] px-4 py-1.5 text-center"
                style={{ background: "rgba(255,255,255,0.05)", maxWidth: "360px", margin: "0 auto" }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.35)",
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    letterSpacing: "0.01em",
                  }}
                >
                  {project.link}
                </span>
              </div>
            </div>

            {/* Screen content area */}
            <div
              className="flex-1 rounded-[10px] flex items-center justify-center relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${project.accent}18 0%, rgba(0,0,0,0.2) 100%)`,
                minHeight: "380px",
              }}
            >
              {/* Inner gradient decoration */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${project.accent}25 0%, transparent 70%)`,
                }}
              />
              <div className="relative z-10 text-center px-8">
                <div
                  className="inline-block mb-4 px-4 py-2 rounded-full"
                  style={{
                    background: `${project.accent}22`,
                    border: `1px solid ${project.accent}44`,
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: project.accent,
                      fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    }}
                  >
                    {project.tags[0]}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "clamp(22px, 3vw, 40px)",
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    fontWeight: 500,
                    letterSpacing: "-0.025em",
                    color: "rgba(251,249,245,0.85)",
                    lineHeight: 1.2,
                    maxWidth: "480px",
                  }}
                >
                  {project.subheading}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview section */}
      <div className="py-24 px-6 sm:px-12">
        <div className="max-w-[1457px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {/* Left: subheading */}
            <div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  color: "#0a0a0a",
                  lineHeight: 1.15,
                }}
              >
                {project.subheading.split(" ").slice(0, -2).join(" ")}{" "}
                <span
                  style={{
                    fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: 400,
                  }}
                >
                  {project.subheading.split(" ").slice(-2).join(" ")}
                </span>
              </h2>
            </div>
            {/* Right: long description */}
            <div className="flex items-start">
              <p
                style={{
                  fontSize: "18px",
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  color: "rgba(10,10,10,0.55)",
                  lineHeight: 1.7,
                }}
              >
                {project.longDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image grid section */}
      <ProjectAnimations project={project} />

      <Footer />
    </main>
  );
}
