import type { Metadata, Viewport } from "next";
import { DM_Sans, Tinos } from "next/font/google";
import { Abertura } from "@/components/Abertura";
import { Cabecalho } from "@/components/Cabecalho";
import { BannerCookies } from "@/components/Cookies";
import { Paineis } from "@/components/Paineis";
import { Rodape } from "@/components/Rodape";
import { loja } from "@/data/products";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
// Mesmas proporções da Times New Roman, para aparelhos que não a têm.
const tinos = Tinos({ variable: "--font-tinos", subsets: ["latin"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: { default: "BRAVO | Moda feminina", template: "%s | BRAVO" },
  description: loja.descricao,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${tinos.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#conteudo" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed">Ir para o conteúdo</a>
        <Abertura />
        <Paineis>
          <Cabecalho />
          <main id="conteudo" className="flex-1">{children}</main>
          <Rodape />
          <BannerCookies />
        </Paineis>
      </body>
    </html>
  );
}
