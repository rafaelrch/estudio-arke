import type { Metadata } from "next";
import DiagnosticFlow from "@/components/DiagnosticFlow";

export const metadata: Metadata = {
  title: "Diagnóstico | Arke Studio",
  description:
    "Preencha o diagnóstico da Arke Studio para aplicarmos a solução certa para o momento da sua marca.",
};

export default function DiagnosticoPage() {
  return <DiagnosticFlow />;
}
