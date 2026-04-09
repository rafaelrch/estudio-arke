"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, KeyboardEvent, useEffect, useMemo, useState } from "react";

type FormValues = {
  contactName: string;
  startupName: string;
  whatsapp: string;
  instagram: string;
  teamSize: string;
  brandingGoal: string;
  mainChallenge: string;
  budget: string;
  decisionAuthority: string;
  extraDetails: string;
};

type BaseQuestion = {
  id: keyof FormValues;
  title: string;
  helper?: string;
};

type TextQuestion = BaseQuestion & {
  kind: "text" | "tel" | "textarea";
  placeholder: string;
  optional?: boolean;
};

type ChoiceQuestion = BaseQuestion & {
  kind: "choice";
  options: Array<{ key: string; label: string }>;
};

type Question = TextQuestion | ChoiceQuestion;

const STORAGE_KEY = "arke-diagnostic-draft";

const initialValues: FormValues = {
  contactName: "",
  startupName: "",
  whatsapp: "",
  instagram: "",
  teamSize: "",
  brandingGoal: "",
  mainChallenge: "",
  budget: "",
  decisionAuthority: "",
  extraDetails: "",
};

function firstName(name: string) {
  const clean = name.trim();
  if (!clean) return "";

  return clean.split(/\s+/)[0];
}

function questionTitle(values: FormValues) {
  const name = firstName(values.contactName);

  return [
    "Como posso te chamar?*",
    `${name ? `${name}, ` : ""}qual o nome da sua startup?*`,
    "Qual o seu Whatsapp?*",
    "Qual o seu instagram?",
    "Quantas pessoas fazem parte do seu time?*",
    "O que você mais quer conquistar com esse projeto de branding/rebranding?*",
    "Qual o maior desafio que você enfrenta hoje?*",
    "Qual o seu orçamento disponível para esse projeto?*",
    "Se estivermos 100% alinhados com a solução do seu desafio, você tem autonomia para tomar essa decisão sozinho na nossa reunião?*",
    "Se quiser me contar mais detalhes sobre o momento que estão vivendo, o espaço é todo seu.",
  ];
}

function buildQuestions(values: FormValues): Question[] {
  const titles = questionTitle(values);

  return [
    {
      id: "contactName",
      kind: "text",
      title: titles[0],
      placeholder: "Digite sua resposta aqui...",
    },
    {
      id: "startupName",
      kind: "text",
      title: titles[1],
      placeholder: "Digite sua resposta aqui...",
    },
    {
      id: "whatsapp",
      kind: "tel",
      title: titles[2],
      helper: "Entraremos em contato por ele",
      placeholder: "(11) 96123-4567",
    },
    {
      id: "instagram",
      kind: "text",
      title: titles[3],
      helper: "Link e/ou @",
      placeholder: "Digite sua resposta aqui...",
      optional: true,
    },
    {
      id: "teamSize",
      kind: "choice",
      title: titles[4],
      options: [
        { key: "A", label: "Só eu por enquanto" },
        { key: "B", label: "2 a 3" },
        { key: "C", label: "4 a 7" },
        { key: "D", label: "8 a 12" },
        { key: "E", label: "13 a 20" },
      ],
    },
    {
      id: "brandingGoal",
      kind: "choice",
      title: titles[5],
      options: [
        { key: "A", label: "Queremos atrair um público diferente" },
        { key: "B", label: "Aumentar o nosso ticket médio/valor percebido" },
        { key: "C", label: "Tornar a empresa mais competitiva" },
        { key: "D", label: "Sermos vistos no nível que entregamos" },
        { key: "E", label: "Minha startup estagnou, preciso voltar a crescer" },
        { key: "F", label: "Precisamos ser mais coerentes com o público que atendemos" },
        { key: "G", label: "Ela está nascendo e precisa chegar do jeito certo" },
        { key: "H", label: "Queremos atrair investidores" },
        { key: "I", label: "Other" },
      ],
    },
    {
      id: "mainChallenge",
      kind: "textarea",
      title: titles[6],
      helper: "Aquele que te fez nos procurar. Seja específico.",
      placeholder: "Digite sua resposta aqui...",
    },
    {
      id: "budget",
      kind: "choice",
      title: titles[7],
      helper: "Esse valor vai orientar a abrangência da proposta que iremos desenvolver",
      options: [
        { key: "A", label: "R$ 3k à 5k" },
        { key: "B", label: "R$ 5k à 8k" },
        { key: "C", label: "R$ 8k à 12k" },
        { key: "D", label: "R$ 12k à 15k" },
        { key: "E", label: "R$ 15k à 20k" },
        { key: "F", label: "R$ 20k à 30k" },
        { key: "G", label: "R$ 30k +" },
      ],
    },
    {
      id: "decisionAuthority",
      kind: "choice",
      title: titles[8],
      options: [
        { key: "A", label: "Sim, sou o único tomador de decisão." },
        { key: "B", label: "Não. Tenho sócio/cônjuge que decide comigo." },
      ],
    },
    {
      id: "extraDetails",
      kind: "textarea",
      title: titles[9],
      placeholder: "Digite sua resposta aqui...",
      optional: true,
    },
  ];
}

function formatWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function DiagnosticFlow() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const questions = useMemo(() => buildQuestions(values), [values]);
  const currentQuestion = questions[step];
  const isLastStep = step === questions.length - 1;
  const progress = ((step + 1) / questions.length) * 100;

  useEffect(() => {
    const draft = window.localStorage.getItem(STORAGE_KEY);
    if (!draft) return;

    try {
      const parsed = JSON.parse(draft) as Partial<FormValues>;
      setValues((current) => ({ ...current, ...parsed }));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  }, [values]);

  useEffect(() => {
    function onWindowKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== "Enter") return;

      if (!started) {
        setStarted(true);
        return;
      }

      if (event.metaKey || event.ctrlKey) {
        void handleAdvance();
      }
    }

    window.addEventListener("keydown", onWindowKeyDown);

    return () => window.removeEventListener("keydown", onWindowKeyDown);
  });

  function updateValue(id: keyof FormValues, value: string) {
    setValues((current) => ({
      ...current,
      [id]: id === "whatsapp" ? formatWhatsapp(value) : value,
    }));
  }

  function validateCurrentStep() {
    const rawValue = values[currentQuestion.id];
    const value = rawValue.trim();

    if ("optional" in currentQuestion && currentQuestion.optional && !value) {
      return true;
    }

    if (!value) {
      setErrorMessage("Preencha essa resposta para continuar.");
      return false;
    }

    if (currentQuestion.id === "whatsapp" && value.replace(/\D/g, "").length < 10) {
      setErrorMessage("Digite um WhatsApp válido com DDD.");
      return false;
    }

    setErrorMessage("");
    return true;
  }

  async function handleAdvance() {
    if (!validateCurrentStep()) return;

    if (isLastStep) {
      setStatus("submitting");
      setErrorMessage("");

      try {
        const response = await fetch("/api/diagnostico", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error("submit_failed");
        }

        setStatus("success");
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        setStatus("error");
        setErrorMessage("Não conseguimos enviar agora. Tente novamente em instantes.");
      }

      return;
    }

    setStep((current) => current + 1);
  }

  function handleBack() {
    setErrorMessage("");
    setStep((current) => Math.max(0, current - 1));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (event.key !== "Enter") return;
    if (currentQuestion.kind === "textarea" && event.shiftKey) return;
    if ((event.metaKey || event.ctrlKey) && currentQuestion.kind === "textarea") {
      event.preventDefault();
      void handleAdvance();
      return;
    }
    if (currentQuestion.kind === "textarea") return;

    event.preventDefault();
    void handleAdvance();
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await handleAdvance();
  }

  if (status === "success") {
    return (
      <section className="min-h-svh bg-[var(--color-bg)] px-6 py-10 text-[var(--color-text-dark)] sm:px-10 lg:px-16">
        <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl items-center justify-center rounded-[32px] bg-[var(--color-bg)]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p
              className="mb-5 text-[13px] uppercase tracking-[0.28em]"
              style={{ color: "rgba(59,59,55,0.58)", fontFamily: "'PP Supply Mono', monospace" }}
            >
              Movimento™
            </p>
            <h1
              className="max-w-4xl text-[clamp(46px,8vw,92px)] leading-[0.95] tracking-[-0.045em]"
              style={{ fontFamily: "'PP Neue Montreal', -apple-system, sans-serif" }}
            >
              Obrigado por dividir o seu momento!
            </h1>
            <p
              className="mt-6 max-w-xl text-[clamp(18px,2vw,24px)] leading-[1.6]"
              style={{ color: "rgba(59,59,55,0.7)" }}
            >
              Entraremos em contato em até 24h.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-svh bg-[var(--color-bg)] px-4 py-4 text-[var(--color-text-dark)] sm:px-6 sm:py-6">
      <div className="mx-auto min-h-[calc(100svh-2rem)] max-w-[1500px] overflow-hidden rounded-[30px] border border-[rgba(59,59,55,0.12)] bg-[var(--color-bg)] shadow-[0_24px_90px_rgba(59,59,55,0.08)]">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="grid min-h-[calc(100svh-2rem)] lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="relative hidden overflow-hidden bg-[linear-gradient(160deg,rgba(244,120,85,0.16),rgba(244,120,85,0.02)_45%,rgba(59,59,55,0.18))] lg:block">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,120,85,0.38),transparent_32%),radial-gradient(circle_at_72%_25%,rgba(59,59,55,0.15),transparent_20%),radial-gradient(circle_at_55%_78%,rgba(244,120,85,0.28),transparent_24%)]" />
                <div className="absolute inset-x-[10%] bottom-[10%] top-[12%] rounded-[28px] border border-white/30 bg-[linear-gradient(180deg,rgba(251,249,245,0.78),rgba(251,249,245,0.22))] backdrop-blur-[10px]" />
                <div className="absolute left-[17%] top-[18%] h-[54%] w-[48%] rounded-[28px] bg-[linear-gradient(180deg,rgba(59,59,55,0.88),rgba(59,59,55,0.56))] shadow-[0_28px_60px_rgba(59,59,55,0.22)]" />
                <div className="absolute bottom-[14%] right-[16%] h-[33%] w-[38%] rounded-[28px] border border-[rgba(59,59,55,0.1)] bg-[rgba(251,249,245,0.75)] shadow-[0_24px_60px_rgba(59,59,55,0.12)] backdrop-blur-md" />
                <div className="absolute left-[23%] top-[24%] max-w-[38%]">
                  <p
                    className="mb-4 text-[12px] uppercase tracking-[0.3em] text-white/62"
                    style={{ fontFamily: "'PP Supply Mono', monospace" }}
                  >
                    Antes de criar, mapear
                  </p>
                  <p
                    className="text-[clamp(26px,3vw,40px)] leading-[1.04] tracking-[-0.035em] text-white"
                    style={{ fontFamily: "'PP Neue Montreal', -apple-system, sans-serif" }}
                  >
                    Aplicar para o Movimento começa com um diagnóstico claro.
                  </p>
                </div>
                <div className="absolute bottom-[19%] right-[21%] max-w-[26%]">
                  <p
                    className="text-[13px] uppercase tracking-[0.24em]"
                    style={{ color: "rgba(59,59,55,0.55)", fontFamily: "'PP Supply Mono', monospace" }}
                  >
                    ARKE STUDIO
                  </p>
                  <div className="mt-4 h-px w-12 bg-[rgba(244,120,85,0.6)]" />
                </div>
              </div>

              <div className="flex min-h-[calc(100svh-2rem)] items-center bg-[var(--color-bg-dark)] px-7 py-10 text-[var(--color-bg)] sm:px-10 lg:px-16">
                <div className="max-w-[480px]">
                  <p
                    className="mb-5 text-[12px] uppercase tracking-[0.28em]"
                    style={{ color: "rgba(251,249,245,0.58)", fontFamily: "'PP Supply Mono', monospace" }}
                  >
                    Movimento™
                  </p>
                  <h1
                    className="text-[clamp(46px,7vw,78px)] leading-[0.96] tracking-[-0.055em]"
                    style={{ fontFamily: "'PP Neue Montreal', -apple-system, sans-serif" }}
                  >
                    O primeiro passo
                  </h1>
                  <p
                    className="mt-6 text-[clamp(18px,2.1vw,28px)] leading-[1.45]"
                    style={{ color: "rgba(251,249,245,0.72)" }}
                  >
                    Responda com calma e sinceridade. Vai ser importante pra sabermos se o Movimento™ é realmente o que você precisa.
                  </p>
                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setStarted(true)}
                      className="rounded-[14px] px-6 py-4 text-[18px] font-medium transition-transform duration-300 hover:-translate-y-0.5"
                      style={{
                        background: "var(--color-accent)",
                        color: "var(--color-bg)",
                        fontFamily: "'PP Neue Montreal', -apple-system, sans-serif",
                      }}
                    >
                      Start
                    </button>
                    <p
                      className="text-[13px] uppercase tracking-[0.18em]"
                      style={{ color: "rgba(251,249,245,0.55)", fontFamily: "'PP Supply Mono', monospace" }}
                    >
                      press Enter ↵
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-h-[calc(100svh-2rem)] flex-col bg-[var(--color-bg)] px-5 py-6 sm:px-8 sm:py-8 lg:px-14"
            >
              <div className="flex items-center justify-between gap-6">
                <button
                  type="button"
                  onClick={step === 0 ? () => setStarted(false) : handleBack}
                  className="text-[12px] uppercase tracking-[0.24em] transition-opacity hover:opacity-70"
                  style={{ color: "rgba(59,59,55,0.6)", fontFamily: "'PP Supply Mono', monospace" }}
                >
                  {step === 0 ? "Voltar ao início" : "Pergunta anterior"}
                </button>
                <div className="flex w-full max-w-[320px] items-center gap-4">
                  <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[rgba(59,59,55,0.12)]">
                    <motion.div
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[var(--color-accent)]"
                    />
                  </div>
                  <span
                    className="shrink-0 text-[12px] uppercase tracking-[0.24em]"
                    style={{ color: "rgba(59,59,55,0.52)", fontFamily: "'PP Supply Mono', monospace" }}
                  >
                    {step + 1}/{questions.length}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center">
                <form onSubmit={handleSubmit} className="w-full max-w-[820px]">
                  <div className="mb-6 flex items-start gap-3">
                    <span
                      className="pt-2 text-[15px] tracking-[0.06em]"
                      style={{ color: "var(--color-accent)", fontFamily: "'PP Supply Mono', monospace" }}
                    >
                      {step + 1} →
                    </span>
                    <div className="max-w-[760px]">
                      <h2
                        className="text-[clamp(22px,2.35vw,32px)] leading-[1.16] tracking-[-0.028em]"
                        style={{ fontFamily: "'PP Neue Montreal', -apple-system, sans-serif" }}
                      >
                        {currentQuestion.title}
                      </h2>
                      {currentQuestion.helper ? (
                        <p className="mt-2 text-[clamp(14px,1.05vw,17px)] leading-[1.45] text-[rgba(59,59,55,0.62)]">
                          {currentQuestion.helper}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-8 ml-0 sm:ml-9">
                    {currentQuestion.kind === "choice" ? (
                      <div className="space-y-3">
                        {currentQuestion.options.map((option) => {
                          const active = values[currentQuestion.id] === option.label;

                          return (
                            <button
                              key={option.key}
                              type="button"
                              onClick={() => updateValue(currentQuestion.id, option.label)}
                              className="flex w-full items-center gap-4 rounded-[16px] border px-4 py-4 text-left transition-all duration-300"
                              style={{
                                borderColor: active ? "rgba(244,120,85,0.8)" : "rgba(244,120,85,0.35)",
                                background: active ? "rgba(244,120,85,0.12)" : "transparent",
                                color: active ? "#a33c20" : "#bf4f31",
                              }}
                            >
                              <span
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border text-[13px]"
                                style={{
                                  borderColor: active ? "rgba(244,120,85,0.8)" : "rgba(244,120,85,0.35)",
                                  fontFamily: "'PP Supply Mono', monospace",
                                }}
                              >
                                {option.key}
                              </span>
                              <span
                                className="text-[clamp(16px,1.45vw,22px)] leading-[1.2] tracking-[-0.015em]"
                                style={{ fontFamily: "'PP Neue Montreal', -apple-system, sans-serif" }}
                              >
                                {option.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : currentQuestion.kind === "textarea" ? (
                      <div>
                        <textarea
                          value={values[currentQuestion.id]}
                          onChange={(event) => updateValue(currentQuestion.id, event.target.value)}
                          onKeyDown={handleKeyDown}
                          placeholder={currentQuestion.placeholder}
                          rows={4}
                          className="min-h-[110px] w-full resize-none border-b bg-transparent pb-3 text-[clamp(18px,2vw,28px)] leading-[1.15] tracking-[-0.022em] outline-none placeholder:text-[rgba(163,60,32,0.62)]"
                          style={{
                            borderColor: "rgba(244,120,85,0.9)",
                            color: "#a33c20",
                            fontFamily: "'PP Neue Montreal', -apple-system, sans-serif",
                          }}
                        />
                        <p
                          className="mt-3 text-[12px] uppercase tracking-[0.18em]"
                          style={{ color: "var(--color-accent)", fontFamily: "'PP Supply Mono', monospace" }}
                        >
                          Shift ⇧ + Enter ↵ para quebrar a linha
                        </p>
                      </div>
                    ) : (
                      <div>
                        <input
                          value={values[currentQuestion.id]}
                          onChange={(event) => updateValue(currentQuestion.id, event.target.value)}
                          onKeyDown={handleKeyDown}
                          type={currentQuestion.kind === "tel" ? "tel" : "text"}
                          inputMode={currentQuestion.kind === "tel" ? "numeric" : "text"}
                          placeholder={currentQuestion.placeholder}
                          className="w-full border-b bg-transparent pb-3 text-[clamp(18px,2vw,28px)] leading-[1.15] tracking-[-0.022em] outline-none placeholder:text-[rgba(163,60,32,0.62)]"
                          style={{
                            borderColor: "rgba(244,120,85,0.9)",
                            color: "#a33c20",
                            fontFamily: "'PP Neue Montreal', -apple-system, sans-serif",
                          }}
                        />
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="rounded-[12px] px-5 py-3 text-[16px] font-medium transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                        style={{
                          background: "var(--color-accent)",
                          color: "var(--color-bg)",
                          fontFamily: "'PP Neue Montreal', -apple-system, sans-serif",
                        }}
                      >
                        {status === "submitting" ? "Enviando..." : isLastStep ? "Submit" : "OK"}
                      </button>
                      <p
                        className="text-[12px] uppercase tracking-[0.18em]"
                        style={{ color: "rgba(59,59,55,0.52)", fontFamily: "'PP Supply Mono', monospace" }}
                      >
                        {currentQuestion.kind === "textarea"
                          ? isLastStep
                            ? "press Cmd ⌘ + Enter ↵"
                            : "press Ctrl/Cmd + Enter ↵"
                          : "press Enter ↵"}
                      </p>
                    </div>

                    {errorMessage ? (
                      <p className="mt-4 text-[15px]" style={{ color: "#b43e24" }}>
                        {errorMessage}
                      </p>
                    ) : null}
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
