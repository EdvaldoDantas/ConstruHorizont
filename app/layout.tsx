import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://construhorizont.co.ao"),
  title: "CONSTRUHORIZONT | Fiscalização e Arquitetura",
  description:
    "Empresa especializada em arquitetura, fiscalização de obras, gestão e consultoria técnica para projetos com excelência e segurança.",
  keywords: [
    "arquitetura",
    "fiscalização de obras",
    "gestão de projetos",
    "consultoria técnica",
    "Luanda",
    "Angola",
  ],
  openGraph: {
    title: "CONSTRUHORIZONT | Fiscalização e Arquitetura",
    description:
      "Projetos arquitetônicos e fiscalização de obras com elevado padrão de qualidade e compromisso técnico.",
    type: "website",
    locale: "pt_BR",
    url: "https://construhorizont.co.ao",
  },
  twitter: {
    card: "summary_large_image",
    title: "CONSTRUHORIZONT | Fiscalização e Arquitetura",
    description:
      "Arquitetura e fiscalização de obras com excelência, precisão e inovação.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
