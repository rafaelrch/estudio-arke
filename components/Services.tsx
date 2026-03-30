"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CARD_HEIGHT = 520;
const STRIP_W = 72;

const serviceCards = [
  {
    id: "branding",
    title: "Branding",
    subtitle:
      "Mergulhamos no negócio, mapeamos o território e só então construímos o visual que vai durar.",
    items: [
      "Identidade Visual",
      "Identidade Verbal",
      "Naming",
      "Estratégia de Marca",
    ],
    expandable: true,
    image: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/koplai/Prancheta-1.png",
  },
  {
    id: "tecnologia",
    title: "Tecnologia",
    subtitle:
      "Do posicionamento ao código. Produtos que sustentam a narrativa da marca e convertem com precisão.",
    items: [
      "Protótipos e MVPs",
      "UX/UI",
      "Landing Pages",
    ],
    expandable: true,
    image: "https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/beautydesk/Prancheta-1.png",
  },
];

const accent = "#f47855";
const font = "-apple-system,'SF Pro Display','Helvetica Neue',Inter,sans-serif";

export default function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string, expandable: boolean) => {
    if (!expandable) return;
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-4"
      style={{ background: "#0a0a0a", borderRadius: "10px 10px 0 0" }}
    >
      <div className="max-w-[1457px] mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          className="text-[15px] uppercase mb-6"
          style={{ fontFamily: font, letterSpacing: "0.08em", color: "rgba(251,249,245,0.5)" }}
        >
          ( O que a gente arquiteta ) ↓
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: 0.1 }}
          className="text-[clamp(34px,4.5vw,52px)] font-medium mb-4"
          style={{ fontFamily: font, color: "#fbf9f5", letterSpacing: "-0.025em" }}
        >
          Estratégia antes de{" "}
          <span style={{ fontFamily: "'IvyOra Display','Playfair Display',Georgia,serif", fontStyle: "italic", fontWeight: 400 }}>
            estética
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.15 }}
          className="text-[18px] mb-12 max-w-[520px]"
          style={{ fontFamily: font, color: "rgba(251,249,245,0.6)", lineHeight: "1.65", letterSpacing: "-0.01em" }}
        >
          Cada entrega começa pelo diagnóstico. A estética é consequência da estratégia, nunca o ponto de partida.
        </motion.p>

        {/* Cards row — all in one flex line */}
        <div style={{ display: "flex", gap: 8, height: CARD_HEIGHT }}>
          {serviceCards.map((card) => {
            const isExpanded = expandedId === card.id;
            const isStrip = expandedId !== null && !isExpanded;

            return (
              <motion.div
                key={card.id}
                layout
                transition={{ type: "spring", bounce: 0.18, duration: 0.58 }}
                onClick={() => toggle(card.id, card.expandable)}
                style={{
                  flex: isStrip ? `0 0 ${STRIP_W}px` : 1,
                  height: CARD_HEIGHT,
                  borderRadius: 10,
                  background: "rgb(14,14,14)",
                  border: "1px solid rgba(251,249,245,0.08)",
                  overflow: "hidden",
                  cursor: card.expandable ? "pointer" : "default",
                  position: "relative",
                }}
              >
                {/* ── STRIP STATE ── */}
                <AnimatePresence>
                  {isStrip && (
                    <motion.div
                      key="strip"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          transform: "rotate(-90deg)",
                          whiteSpace: "nowrap",
                          fontFamily: font,
                          fontSize: 13,
                          letterSpacing: "0.06em",
                          color: "rgba(251,249,245,0.55)",
                          textTransform: "uppercase",
                        }}
                      >
                        {card.title}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── EXPANDED STATE ── */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, delay: 0.1 }}
                      style={{ display: "flex", height: "100%" }}
                    >
                      {/* Left: content */}
                      <div
                        style={{
                          flex: "0 0 42%",
                          padding: "48px 48px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          gap: 0,
                        }}
                      >
                        <p
                          style={{
                            fontFamily: font,
                            fontSize: 48,
                            fontWeight: 500,
                            color: "#fbf9f5",
                            letterSpacing: "-0.03em",
                            marginBottom: 14,
                          }}
                        >
                          {card.title}
                        </p>
                        <p
                          style={{
                            fontFamily: font,
                            fontSize: 17,
                            color: "rgba(251,249,245,0.55)",
                            lineHeight: 1.65,
                            letterSpacing: "-0.01em",
                            marginBottom: 44,
                          }}
                        >
                          {card.subtitle}
                        </p>

                        {/* Services grid */}
                        {card.items && (
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: card.items.length > 2 ? "1fr 1fr" : "1fr",
                              rowGap: 22,
                              columnGap: 32,
                            }}
                          >
                            {card.items.map((item) => (
                              <div
                                key={item}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 10,
                                  fontFamily: font,
                                  fontSize: 18,
                                  color: "rgba(251,249,245,0.75)",
                                  letterSpacing: "-0.01em",
                                }}
                              >
                                <span style={{ color: accent, fontSize: 20 }}>→</span>
                                {item}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right: image */}
                      <div
                        style={{
                          flex: 1,
                          overflow: "hidden",
                          borderLeft: "1px solid rgba(251,249,245,0.06)",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.image}
                          alt=""
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── DEFAULT (not expanded, not strip) ── */}
                <AnimatePresence>
                  {!isExpanded && !isStrip && (
                    <motion.div
                      key="default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        padding: 32,
                        background: "rgb(14,14,14)",
                      }}
                    >
                      {/* Image background */}
                      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.image}
                          alt=""
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                        {/* Dark overlay so text remains legible */}
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(rgba(14,14,14,0.25) 0%, rgba(14,14,14,0.72) 100%)",
                          }}
                        />
                      </div>

                      {/* Title at bottom */}
                      <div style={{ position: "relative", zIndex: 1 }}>
                        <p
                          style={{
                            fontFamily: font,
                            fontSize: 20,
                            fontWeight: 400,
                            color: "#fbf9f5",
                            letterSpacing: "-0.015em",
                          }}
                        >
                          {card.title}
                        </p>
                        {card.expandable && (
                          <p
                            style={{
                              fontFamily: font,
                              fontSize: 12,
                              color: "rgba(251,249,245,0.35)",
                              marginTop: 4,
                              letterSpacing: "0.02em",
                            }}
                          >
                            {card.items?.length} serviços →
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
