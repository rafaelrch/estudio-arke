"use client";

import { motion } from "framer-motion";

const columns = [
  {
    heading: "Arke Studio",
    links: [
      { label: "Salvador, Brasil", href: "#" },
    ],
    isInfo: true,
    tagline: "Antes de criar, mapear.",
  },
  {
    heading: "Índice",
    links: [
      { label: "Início", href: "/" },
      { label: "Trabalhos", href: "#work" },
      { label: "Serviços", href: "#services" },
      { label: "Sobre", href: "#about" },
      { label: "Método", href: "#metodo" },
    ],
  },
  {
    heading: "Políticas",
    links: [
      { label: "Política de Privacidade", href: "/politica-de-privacidade" },
    ],
  },
  {
    heading: "Redes Sociais",
    links: [
      { label: "Instagram", href: "#" },
      { label: "Behance", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="px-4 pb-4" style={{ background: "#fbf9f5" }}>
      <div
        className="relative overflow-hidden rounded-[12px] p-6 sm:p-10"
        style={{ background: "#0a0a0a" }}
      >
        {/* Red glow background — decorativo intencional */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 40% at 50% 100%, rgba(180,40,20,0.7) 0%, transparent 70%)",
          }}
        />

        {/* Decorative dot grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="footer-dots" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="rgba(251,249,245,0.8)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footer-dots)" />
          </svg>
        </div>

        <div className="relative z-10">
          {/* Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
            {columns.map((col, colIdx) => (
              <motion.div
                key={col.heading}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0, duration: 0.4, delay: colIdx * 0.05 }}
              >
                {colIdx === 0 ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/arkeBranco.svg" alt="Arke Studio" style={{ height: 30, width: "auto", display: "block", marginBottom: 16 }} />
                ) : (
                  <p
                    className="text-[18px] font-normal mb-4"
                    style={{
                      fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                      lineHeight: "25.2px",
                      color: "#fbf9f5",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {col.heading}
                  </p>
                )}
                <ul className="space-y-2">
                  {col.links.map((link, i) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        bounce: 0,
                        delay: colIdx * 0.05 + i * 0.04,
                        duration: 0.4,
                      }}
                    >
                      <a
                        href={link.href}
                        className="text-[15px] hover:text-[#fbf9f5] transition-colors duration-200"
                        style={{
                          fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                          color: "rgba(251,249,245,0.5)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
                {col.tagline && (
                  <p
                    className="mt-4 text-[13px]"
                    style={{
                      fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                      color: "rgba(251,249,245,0.3)",
                      fontStyle: "italic",
                    }}
                  >
                    {col.tagline}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6"
            style={{ borderTop: "1px solid rgba(251,249,245,0.1)" }}
          >
            <p
              className="text-[15px]"
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                color: "rgba(251,249,245,0.6)",
                letterSpacing: "-0.01em",
              }}
            >
              © 2026 Arke Studio. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  background: "#31EE33",
                  boxShadow: "rgba(49,238,51,0.5) 0px 0px 10px 0px",
                }}
              />
              <span
                className="text-[12px] uppercase"
                style={{
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  letterSpacing: "0.08em",
                  color: "rgba(251,249,245,0.5)",
                }}
              >
                Disponível para novos projetos
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
