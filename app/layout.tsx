import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Arke Studio — Branding estratégico",
  description:
    "Tiramos sua marca do improviso e a tornamos impossível de ignorar. Estúdio de branding estratégico para founders e negócios em crescimento.",
  icons: {
    icon: "/FAVICON.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (history.scrollRestoration) { history.scrollRestoration = 'manual'; } window.scrollTo(0, 0);`,
          }}
        />
      </head>
      <body className="min-h-full">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
