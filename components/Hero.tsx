"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative min-h-svh overflow-hidden flex flex-col"
      style={{
        background: "linear-gradient(135deg, #fbf9f5 55%, rgba(244,120,85,0.18) 100%)",
        borderRadius: "16px",
      }}
    >
      {/* Hero video */}
      <motion.div
        initial={{ opacity: 0, y: 334 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1, ease: [0.1, -0.01, 0.14, 1] }}
        className="absolute right-0 top-0 w-[42%] h-[80%] hidden md:block overflow-hidden"
        style={{ top: "10%", borderRadius: "12px" }}
      >
        <video
          src="https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/arkeAnimation.webm"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        {/* Fade left edge so video blends into hero text area */}
        <div
          className="absolute inset-y-0 left-0 w-32 pointer-events-none"
          style={{ background: "linear-gradient(to right, #fbf9f5, transparent)" }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-between flex-1 p-8 md:px-16 md:py-10">
        {/* Main content */}
        <div className="flex-1 flex flex-col justify-center max-w-[640px] pt-32 pb-16">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15px] uppercase mb-6"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.08em",
              color: "rgba(0,0,0,0.45)",
            }}
          >
            [ branding estratégico ] →
          </motion.p>

          {/* Heading — SF Display + IvyOra split */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-medium leading-[1.05] mb-6"
            style={{
              fontSize: "clamp(44px,6.5vw,80px)",
              color: "#0a0a0a",
              letterSpacing: "-0.025em",
            }}
          >
            <span
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              }}
            >
              Marcas impossíveis de{" "}
            </span>
            <span
              style={{
                fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              ignorar.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[22px] leading-[1.6] mb-10 max-w-[460px]"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              color: "rgba(0,0,0,0.58)",
              letterSpacing: "-0.01em",
            }}
          >
            Estratégia, design e tecnologia alinhados para startups que querem captar mais clientes, escalar mais rápido e chegar às conversas certas com investidores.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#work"
              className="flex items-center gap-2 rounded-[10px] px-5 py-3 text-[13px] uppercase transition-opacity hover:opacity-80"
              style={{
                background: "#0a0a0a",
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                letterSpacing: "0.04em",
                color: "#fbf9f5",
              }}
            >
              Ver projetos →
            </a>
            <a
              href="https://cxmnoxoj4xc.typeform.com/to/hSbinkBh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-[10px] px-5 py-3 text-[13px] uppercase transition-opacity hover:opacity-80"
              style={{
                background: "#f47855",
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                letterSpacing: "0.04em",
                color: "#fbf9f5",
              }}
            >
              Fazer diagnóstico →
            </a>
          </motion.div>
        </div>

        {/* Footer row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex items-center justify-between"
          style={{
            color: "rgba(0,0,0,0.38)",
            fontSize: "14px",
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
          }}
        >
          <p>Antes de criar, mapear. ↓</p>
          <p>Est. em 2020</p>
        </motion.div>
      </div>
    </section>
  );
}
