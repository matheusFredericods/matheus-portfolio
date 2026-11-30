import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import { LanguageProvider } from "../contexts/LanguageContext";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matheus Santos | Full Stack Developer",
  description: "Portfólio de Matheus Santos, Full Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${bebasNeue.variable} ${manrope.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
