import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"]
});

const siteUrl = "https://portifgabrielgf-dev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gabriel Goldoni Flores | Desenvolvedor de Software",
  description:
    "Portfólio de Gabriel Goldoni Flores com projetos de desenvolvimento web, dados, inteligência artificial e automação.",
  openGraph: {
    url: siteUrl,
    type: "website",
    locale: "pt_BR",
    title: "Gabriel Goldoni Flores | Desenvolvedor de Software",
    description:
      "Projetos de desenvolvimento web, dados, inteligência artificial e automação."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
