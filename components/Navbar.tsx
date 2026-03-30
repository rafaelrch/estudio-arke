"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "TRABALHOS", href: "#work" },
  { label: "SERVIÇOS", href: "#services" },
  { label: "SOBRE", href: "#about" },
  { label: "MÉTODO", href: "#metodo" },
  { label: "CONTATO", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-8">
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1557px] border-1 border-white-5 mx-auto rounded-[20px] px-4 h-[88px] flex items-center justify-between"
        style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(10px)" }}
      >
        {/* Logo */}
        <a href="/" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/arkeBranco.svg" alt="Arke Studio" style={{ height: 52, width: "auto", display: "block" }} />
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[14px] uppercase transition-colors duration-200 hover:text-[#f47855]"
                style={{
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  letterSpacing: "0.04em",
                  color: "#fbf9f5",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="https://cxmnoxoj4xc.typeform.com/to/hSbinkBh"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 rounded-[10px] h-10 px-4 whitespace-nowrap transition-opacity hover:opacity-80"
            style={{
              background: "#fbf9f5",
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              fontSize: "13px",
              letterSpacing: "0.04em",
              color: "#0a0a0a",
              textTransform: "uppercase",
            }}
          >
            FAZER DIAGNÓSTICO →
          </a>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-1"
            style={{ color: "#fbf9f5" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="lg:hidden mt-2 mx-auto max-w-[1457px] rounded-[10px] p-6 flex flex-col gap-4"
          style={{ background: "rgba(0,0,0,0.97)", backdropFilter: "blur(15px)" }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] uppercase transition-colors hover:text-[#f47855]"
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                letterSpacing: "0.04em",
                color: "#fbf9f5",
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://cxmnoxoj4xc.typeform.com/to/hSbinkBh"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-[10px] h-10 px-4 text-[13px] uppercase w-fit transition-opacity hover:opacity-80"
            style={{
              background: "#fbf9f5",
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.04em",
              color: "#0a0a0a",
            }}
            onClick={() => setMobileOpen(false)}
          >
            FAZER DIAGNÓSTICO →
          </a>
        </motion.div>
      )}
    </header>
  );
}
