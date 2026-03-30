"use client";

import { motion } from "framer-motion";
import GlobeCanvas from "./GlobeCanvas";

const stats = [
  { number: "6+", label: "Anos de operação" },
  { number: "80+", label: "Projetos entregues" },
  { number: "40+", label: "Marcas arquitetadas" },
];

const features = [
  {
    title: "Baseado no Brasil",
    desc: "Estúdio remoto trabalhando com founders em toda a América Latina, América do Norte e Europa.",
    accent: "#f47855",
  },
];

export default function Stats() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-10"
      style={{
        background: "#0a0a0a",
        borderRadius: "0 0 10px 10px",
      }}
    >
      <div className="max-w-[1457px] mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          className="text-[15px] uppercase mb-16"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            letterSpacing: "0.08em",
            color: "rgba(251,249,245,0.5)",
          }}
        >
          ( Sobre a Arke ) ↓
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left: stats */}
          <div className="flex flex-col gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: i * 0.08 }}
                className="rounded-[10px] p-8 flex flex-col gap-2"
                style={{
                  background: "rgb(20,20,20)",
                  border: "1px solid rgba(251,249,245,0.06)",
                }}
              >
                <h3
                  className="text-[44px] font-medium leading-[48px]"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    letterSpacing: "-0.03em",
                    color: "#fbf9f5",
                  }}
                >
                  {stat.number}
                </h3>
                <p
                  className="text-[17px]"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    color: "rgba(251,249,245,0.5)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Center: feature cards */}
          <div className="flex flex-col gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="rounded-[10px] p-8 flex-1"
                style={{
                  background: "rgb(20,20,20)",
                  border: "1px solid rgba(251,249,245,0.06)",
                }}
              >
                <h4
                  className="text-[21px] font-normal mb-3"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    color: f.accent,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.title}
                </h4>
                <p
                  className="text-[16px] leading-[1.65]"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    color: "rgba(251,249,245,0.55)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right: availability */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: 0.2 }}
            className="rounded-[10px] overflow-hidden flex flex-col justify-between"
            style={{
              background: "rgb(20,20,20)",
              border: "1px solid rgba(251,249,245,0.06)",
              minHeight: "360px",
            }}
          >
            {/* Globe decorative — flush, centered */}
            <div className="flex-1 flex items-center justify-center overflow-hidden">
              <GlobeCanvas />
            </div>

            {/* Bottom label */}
            <div className="px-8 pb-7">
              <div className="flex items-center gap-2">
                <div className="relative shrink-0" style={{ width: 10, height: 10 }}>
                  <span
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{ background: "rgba(49,238,51,0.45)" }}
                  />
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "#31EE33",
                      boxShadow: "0 0 10px 3px rgba(49,238,51,0.8)",
                    }}
                  />
                </div>
                <span
                  className="text-[12px] uppercase"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    letterSpacing: "0.08em",
                    color: "#fbf9f5",
                  }}
                >
                  DISPONÍVEL PARA PROJETOS
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
