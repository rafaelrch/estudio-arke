"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-12"
      style={{ background: "#fbf9f5" }}
    >
      <div className="max-w-[1457px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          className="text-[15px] uppercase mb-6"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            letterSpacing: "0.08em",
            color: "rgba(0,0,0,0.45)",
          }}
        >
          ( Sério )
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.15, duration: 0.7, delay: 0.1 }}
          className="font-medium leading-[1] mb-6"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            fontSize: "clamp(62px, 10vw, 154px)",
            color: "#0a0a0a",
            letterSpacing: "-0.035em",
          }}
        >
          Sua marca está no{" "}
          <span
            style={{
              fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            improviso?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.2 }}
          className="text-[18px] mb-10 max-w-[560px]"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            color: "rgba(0,0,0,0.58)",
            lineHeight: "1.65",
            letterSpacing: "-0.01em",
          }}
        >
          Tiramos sua marca do improviso e a tornamos impossível de ignorar. Antes de criar, mapear.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5, delay: 0.3 }}
        >
          <a
            href="https://cxmnoxoj4xc.typeform.com/to/hSbinkBh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-[13px] uppercase transition-opacity hover:opacity-80"
            style={{
              background: "#0a0a0a",
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.04em",
              color: "#fbf9f5",
            }}
          >
            Fazer diagnóstico →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
