"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "A Arke foi a primeira agência que mergulhou de verdade no nosso negócio antes de mostrar qualquer visual. O resultado não foi só uma marca bonita, foi uma marca que a gente consegue operar.",
    name: "Lucas Fernandes",
    role: "CEO",
    company: "Nexus Co.",
    initials: "LF",
    color: "#f47855",
  },
  {
    quote: "Antes da Arke, a gente tinha identidade visual. Depois, tínhamos marca. A diferença é estrutural, e aparece em tudo, do pitch ao feed.",
    name: "Mariana Costa",
    role: "Head de Marketing",
    company: "Vertex Labs",
    initials: "MC",
    color: "#f47855",
  },
  {
    quote: "O processo me assustou no começo, muito diagnóstico, muita pergunta. Aí entendi: era exatamente isso que faltava. Profundidade antes do visual.",
    name: "André Lima",
    role: "Fundador",
    company: "Prism Media",
    initials: "AL",
    color: "#31EE33",
  },
  {
    quote: "Tinham me vendido branding antes. Ninguém tinha me vendido fundação. A Arke entrega as duas coisas, nessa ordem.",
    name: "Camila Santos",
    role: "Diretora de Marca",
    company: "Aeon Brands",
    initials: "CS",
    color: "#f47855",
  },
  {
    quote: "O briefing da Arke foi mais estratégico do que qualquer consultoria de negócios que contratei. A marca saiu diferente porque o processo foi diferente.",
    name: "Pedro Oliveira",
    role: "CMO",
    company: "Orbit Tech",
    initials: "PO",
    color: "#f47855",
  },
  {
    quote: "A gente não sabia explicar o que fazia de diferente. Depois do MAPA, cada pessoa do time fala a mesma coisa, sem decorar script.",
    name: "Julia Martins",
    role: "Co-Fundadora",
    company: "Echo Studio",
    initials: "JM",
    color: "#f47855",
  },
  {
    quote: "A Arke transformou nosso conceito em uma marca que funciona dentro e fora do produto. Com a Koplai, o resultado foi clareza e velocidade nas decisões.",
    name: "Rafael Moreira",
    role: "CEO",
    company: "Koplai",
    initials: "RM",
    color: "#1E68FF",
  },
  {
    quote: "O trabalho de brand strategy da Arke deu vida ao posicionamento da Codorna. Hoje nossa comunicação fala por si e o público entende o valor imediato.",
    name: "Ana Beatriz",
    role: "Head de Marca",
    company: "Codorna",
    initials: "AB",
    color: "#F24A7E",
  },
  {
    quote: "A identidade construída com a Arke fez a BeautyDesk parecer muito mais profissional e confiável. Isso nos ajudou a ganhar clientes grandes em semanas.",
    name: "Marcos Lima",
    role: "Cofundador",
    company: "BeautyDesk",
    initials: "ML",
    color: "#0B3D91",
  },
  {
    quote: "A Arke nos ajudou a transformar o estilo da Youh em uma marca coesa, moderna e memorável. O resultado aparece em cada peça e em cada cliente que chega.",
    name: "Letícia Dias",
    role: "Fundadora",
    company: "Youh",
    initials: "LD",
    color: "#FF6B2E",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div
      className="rounded-[14px] p-8 flex flex-col gap-6 shrink-0"
      style={{
        width: "380px",
        background: "#ffffff",
        border: "1px solid #b2b1af",
      }}
    >
      <p
        className="text-[17px] leading-relaxed flex-1"
        style={{
          fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
          color: "rgba(10,10,10,0.8)",
          letterSpacing: "-0.01em",
        }}
      >
        &ldquo;{t.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-[13px] font-medium"
          style={{
            background: `${t.color}22`,
            color: t.color,
            border: `1px solid ${t.color}44`,
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
          }}
        >
          {t.initials}
        </div>
        <div>
          <p
            className="text-[15px] font-medium"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              color: "#0a0a0a",
            }}
          >
            {t.name}
          </p>
          <p
            className="text-[11px] uppercase"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.06em",
              color: "rgba(10,10,10,0.45)",
            }}
          >
            {t.role} · {t.company}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="py-20 overflow-hidden"
      style={{ background: "#fbf9f5" }}
    >
      <div className="max-w-[1457px] mx-auto px-4 sm:px-12">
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
          ( DEPOIMENTOS )
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6, delay: 0.1 }}
          className="text-[clamp(38px,5vw,64px)] font-medium leading-[1.1] mb-14"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            color: "#0a0a0a",
            letterSpacing: "-0.025em",
          }}
        >
          Não acredite em{" "}
          <span
            style={{
              fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            nós.
          </span>
        </motion.h2>
      </div>

      {/* Carousel */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #fbf9f5, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #fbf9f5, transparent)" }}
        />

        <motion.div
          className="flex gap-4 pl-4"
          style={{ width: "max-content" }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
