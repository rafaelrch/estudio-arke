"use client";

import { motion } from "framer-motion";

export default function Founder() {
  return (
    <section
      className="py-20 px-4 sm:px-10"
      style={{ background: "#0a0a0a" }}
    >
      <div className="max-w-[1457px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              className="text-[15px] uppercase mb-4"
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                letterSpacing: "0.08em",
                color: "rgba(251,249,245,0.5)",
              }}
            >
              ( O fundador )
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: 0.1 }}
              className="text-[clamp(34px,4.5vw,52px)] font-medium mb-2"
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                color: "#fbf9f5",
                letterSpacing: "-0.025em",
              }}
            >
              Rafael{" "}
              <span
                style={{
                  fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                }}
              >
                Rocha
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.15 }}
              className="text-[15px] mb-8"
              style={{
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                letterSpacing: "0.04em",
                color: "#f47855",
              }}
            >
              Fundador &amp; Diretor Criativo da Arke
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.2 }}
              className="space-y-4 mb-10"
            >
              <p
                className="text-[18px] leading-[1.7]"
                style={{
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  color: "rgba(251,249,245,0.6)",
                  letterSpacing: "-0.01em",
                }}
              >
                Rafael construiu 7 produtos de tecnologia antes de entender que o que faltava não era design, era profundidade. Fundou a Arke em 2020 com um método próprio: mergulhar no negócio antes de tocar em qualquer visual.
              </p>
              <p
                className="text-[18px] leading-[1.7]"
                style={{
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  color: "rgba(251,249,245,0.6)",
                  letterSpacing: "-0.01em",
                }}
              >
                Hoje, a Arke arquiteta marcas para founders e negócios em crescimento, do diagnóstico ao guia, entregando clareza, posicionamento e identidade que escalam com o negócio.
              </p>
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.3 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[13px] uppercase transition-opacity hover:opacity-80"
              style={{
                background: "#fbf9f5",
                fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                letterSpacing: "0.04em",
                color: "#0a0a0a",
              }}
            >
              Trabalhe com Rafael →
            </motion.a>
          </div>

          {/* Right: photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.8, delay: 0.1 }}
            className="relative rounded-[14px] overflow-hidden"
            style={{ minHeight: "500px" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://tqlehhfvlimtgqozqwmb.supabase.co/storage/v1/object/public/projetos/Rafael.png"
              alt="Rafael Rocha"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", minHeight: "500px" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
