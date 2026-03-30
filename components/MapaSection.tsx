"use client";

import { motion } from "framer-motion";

const steps = [
  {
    letter: "M",
    title: "Mergulho",
    desc: "Imergimos no negócio, no mercado e no público antes de qualquer decisão criativa. Sem atalhos, o diagnóstico define tudo.",
    number: "01",
  },
  {
    letter: "A",
    title: "Análise",
    desc: "Mapeamos padrões, gaps e oportunidades que a maioria ignora. É aqui que encontramos o terreno onde sua marca vai se posicionar.",
    number: "02",
  },
  {
    letter: "P",
    title: "Posicionamento",
    desc: "Definimos onde sua marca precisa estar na mente do público, o ângulo único que torna impossível ignorá-la.",
    number: "03",
  },
  {
    letter: "A",
    title: "Aplicação",
    desc: "Construímos a identidade visual e verbal com fundação sólida. Cada decisão estética tem lastro estratégico.",
    number: "04",
  },
];

export default function MapaSection() {
  return (
    <section
      id="metodo"
      className="py-20 px-4 sm:px-4"
      style={{ background: "#0a0a0a" }}
    >
      <div className="max-w-[1457px] mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          className="text-[15px] uppercase mb-6"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            letterSpacing: "0.08em",
            color: "rgba(251,249,245,0.5)",
          }}
        >
          ( Método MAPA )
        </motion.p>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2
            className="text-[clamp(38px,5vw,66px)] font-medium leading-[1.1]"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              color: "#fbf9f5",
              letterSpacing: "-0.025em",
            }}
          >
            Antes de criar,{" "}
            <span
              style={{
                fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              mapear.
            </span>
          </h2>
          <p
            className="text-[18px] mt-4 max-w-[500px]"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              color: "rgba(251,249,245,0.55)",
              lineHeight: "1.65",
              letterSpacing: "-0.01em",
            }}
          >
            Um método próprio desenvolvido ao longo de 6 anos e mais de 80 projetos. Cada etapa tem propósito estratégico.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: i * 0.1 }}
              className="relative overflow-hidden rounded-[10px] p-8 flex flex-col gap-4"
              style={{
                background: "rgb(20,20,20)",
                border: "1px solid rgba(251,249,245,0.08)",
                minHeight: "340px",
              }}
            >
              {/* Step number */}
              <span
                className="text-[12px] uppercase"
                style={{
                  fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                  letterSpacing: "0.08em",
                  color: "rgba(251,249,245,0.3)",
                }}
              >
                {step.number}
              </span>

              {/* Large letter */}
              <div
                className="text-[88px] font-normal leading-[1]"
                style={{
                  fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
                  fontStyle: "italic",
                  color: "#f47855",
                }}
              >
                {step.letter}
              </div>

              {/* Title + description */}
              <div className="mt-auto">
                <h3
                  className="text-[20px] font-normal mb-3"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    color: "#fbf9f5",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[16px] leading-[1.7]"
                  style={{
                    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
                    color: "rgba(251,249,245,0.55)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
