"use client";

import { motion } from "framer-motion";

const awards = [
  { org: "Awwwards", title: "Site of the Day", project: "Nexus Identity System", year: "2025" },
  { org: "CSS Design Awards", title: "Special Kudos", project: "Orbit Tech Platform", year: "2025" },
  { org: "Webby Awards", title: "Nominee — Best Visual Design", project: "Aeon Rebrand", year: "2024" },
  { org: "Awwwards", title: "Developer Award", project: "Echo Motion Site", year: "2024" },
  { org: "Behance", title: "Featured — Motion Graphics", project: "Prism Campaign", year: "2024" },
  { org: "Framer", title: "Community Pick", project: "Vertex Labs Website", year: "2023" },
];

export default function Awards() {
  return (
    <section
      className="py-20 px-4 sm:px-12"
      style={{ background: "#fbf9f5" }}
    >
      <div className="max-w-[1457px] mx-auto">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          className="text-[15px] uppercase mb-4"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            letterSpacing: "0.08em",
            color: "rgba(0,0,0,0.45)",
          }}
        >
          ( Prêmios &amp; Reconhecimentos ) ↓
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2
            className="text-[clamp(38px,5.5vw,64px)] font-normal leading-[1.1]"
            style={{
              fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              color: "#0a0a0a",
              letterSpacing: "-0.02em",
            }}
          >
            Não corremos atrás de prêmios.*
          </h2>
          <p
            className="text-[14px] uppercase mt-2"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.08em",
              color: "#f47855",
            }}
          >
            *Eles nos encontram
          </p>
        </motion.div>

        {/* Awards list */}
        <div className="space-y-0">
          {awards.map((award, i) => (
            <motion.div
              key={`${award.org}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0, duration: 0.4, delay: i * 0.05 }}
              className="flex items-center justify-between py-5 group cursor-pointer"
              style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
            >
              <div className="flex items-center gap-6 sm:gap-12">
                <span
                  className="text-[12px] uppercase w-[120px] shrink-0"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    letterSpacing: "0.06em",
                    color: "rgba(0,0,0,0.4)",
                  }}
                >
                  {award.org}
                </span>
                <div>
                  <p
                    className="text-[17px] font-normal group-hover:text-[#f47855] transition-colors"
                    style={{
                      fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                      color: "#0a0a0a",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {award.title}
                  </p>
                  <p
                    className="text-[14px] mt-0.5"
                    style={{
                      fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                      color: "rgba(0,0,0,0.4)",
                    }}
                  >
                    {award.project}
                  </p>
                </div>
              </div>
              <span
                className="text-[14px] shrink-0"
                style={{
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  letterSpacing: "0.04em",
                  color: "rgba(0,0,0,0.4)",
                }}
              >
                {award.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
