import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade — Arke Studio",
  description: "Como a Arke Studio coleta, usa e protege suas informações pessoais.",
};

export default function PrivacyPolicy() {
  return (
    <main style={{ background: "#fbf9f5", minHeight: "100vh" }}>
      <div className="max-w-[760px] mx-auto px-6 py-24">
        {/* Nav */}
        <div className="flex items-center justify-between mb-16">
          <Link href="/" style={{ background: "#0a0a0a", borderRadius: "8px", padding: "8px 14px", display: "inline-flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/arkeBranco.svg" alt="Arke Studio" style={{ height: 22, width: "auto", display: "block" }} />
          </Link>
          <Link
            href="/"
            className="text-[13px] uppercase transition-opacity hover:opacity-60"
            style={{
              fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
              letterSpacing: "0.06em",
              color: "rgba(0,0,0,0.45)",
            }}
          >
            ← Voltar
          </Link>
        </div>

        {/* Header */}
        <p
          className="text-[13px] uppercase mb-4"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            letterSpacing: "0.08em",
            color: "rgba(0,0,0,0.4)",
          }}
        >
          Última atualização: março de 2026
        </p>

        <h1
          className="font-medium mb-4"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            color: "#0a0a0a",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
          }}
        >
          Política de{" "}
          <span
            style={{
              fontFamily: "'IvyOra Display', 'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            Privacidade
          </span>
        </h1>

        <p
          className="text-[18px] mb-16"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
            color: "rgba(0,0,0,0.55)",
            lineHeight: 1.65,
            letterSpacing: "-0.01em",
          }}
        >
          A Arke Studio respeita sua privacidade e está comprometida em proteger as informações
          que você compartilha conosco. Este documento explica como coletamos, usamos e
          protegemos seus dados.
        </p>

        <div
          className="space-y-12"
          style={{
            fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Inter, sans-serif",
          }}
        >
          {[
            {
              title: "1. Informações que coletamos",
              body: "Coletamos informações que você nos fornece diretamente, como nome, e-mail e detalhes do projeto, ao entrar em contato via formulário ou e-mail. Não coletamos dados sem o seu consentimento explícito.",
            },
            {
              title: "2. Como usamos suas informações",
              body: "As informações coletadas são usadas exclusivamente para responder às suas solicitações, enviar propostas de projeto e manter comunicação relacionada ao nosso trabalho em conjunto. Não utilizamos seus dados para fins comerciais de terceiros.",
            },
            {
              title: "3. Compartilhamento de dados",
              body: "A Arke Studio não vende, aluga nem compartilha suas informações pessoais com terceiros, exceto quando necessário para a prestação do serviço contratado (ex.: ferramentas de gestão de projeto) ou quando exigido por lei.",
            },
            {
              title: "4. Armazenamento e segurança",
              body: "Seus dados são armazenados em servidores seguros com acesso restrito. Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações contra acesso não autorizado, perda ou alteração.",
            },
            {
              title: "5. Cookies e rastreamento",
              body: "Nosso site pode utilizar cookies essenciais para garantir o funcionamento básico das páginas. Não utilizamos cookies de rastreamento para publicidade de terceiros. Você pode desativar cookies nas configurações do seu navegador.",
            },
            {
              title: "6. Seus direitos",
              body: "Você tem o direito de acessar, corrigir ou solicitar a exclusão dos seus dados pessoais a qualquer momento. Para exercer esses direitos, entre em contato pelo e-mail hello@arkestudio.com.",
            },
            {
              title: "7. Links externos",
              body: "Nosso site pode conter links para sites de terceiros. A Arke Studio não é responsável pelas práticas de privacidade desses sites e recomenda que você leia as políticas de privacidade de cada site que visitar.",
            },
            {
              title: "8. Alterações nesta política",
              body: "Podemos atualizar esta Política de Privacidade periodicamente. Quaisquer alterações serão publicadas nesta página com a data de atualização. O uso contínuo do nosso site após as alterações constitui aceitação da política revisada.",
            },
            {
              title: "9. Contato",
              body: "Se tiver dúvidas sobre esta política ou sobre como tratamos suas informações, entre em contato: hello@arkestudio.com",
            },
          ].map((section) => (
            <div key={section.title} style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }} className="pt-8">
              <h2
                className="text-[20px] font-medium mb-3"
                style={{
                  color: "#0a0a0a",
                  letterSpacing: "-0.015em",
                }}
              >
                {section.title}
              </h2>
              <p
                className="text-[17px] leading-[1.7]"
                style={{
                  color: "rgba(0,0,0,0.6)",
                  letterSpacing: "-0.01em",
                }}
              >
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
