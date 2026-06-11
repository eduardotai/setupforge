import type { Metadata } from "next";
import { Saira_Condensed, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const saira = Saira_Condensed({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-saira",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "SetupForge — Setups de sim racing comprovados + IA em português",
  description:
    "O ProtonDB do sim racing brasileiro. Compartilhe setups com tempo validado, filtre pelo seu hardware e receba sugestões práticas de um coach de IA em português.",
  openGraph: {
    title: "SetupForge — Para de chutar setup",
    description:
      "Setups comprovados com tempo real, votados pela comunidade, e um coach de IA que fala a sua língua.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${saira.variable} ${archivo.variable} ${plexMono.variable} bg-asphalt font-sans text-paper antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
