"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { produtos } from "@/data/products";
import { Busca } from "./Busca";
import { DetalhesProduto } from "./DetalhesProduto";
import { Menu } from "./Menu";
import { PreferenciasCookies } from "./Cookies";
import { Sacola } from "./Sacola";

/** Janela aberta sobre a página. Só existe uma por vez. */
export type Painel =
  | { tipo: "sacola" | "busca" | "menu" | "cookies" }
  | { tipo: "produto"; id: string };

const Contexto = createContext<{ abrir: (p: Painel) => void; fechar: () => void } | null>(null);

export function usePaineis() {
  const c = useContext(Contexto);
  if (!c) throw new Error("usePaineis precisa estar dentro de <Paineis>");
  return c;
}

export function Paineis({ children }: { children: ReactNode }) {
  const rota = usePathname();
  const [estado, setEstado] = useState<{ painel: Painel; rota: string } | null>(null);
  // Ao mudar de página (inclusive pelo botão voltar), a janela some sozinha.
  const painel = estado?.rota === rota ? estado.painel : null;
  const abrir = (p: Painel) => setEstado({ painel: p, rota });
  const fechar = () => setEstado(null);
  const produto = painel?.tipo === "produto" ? produtos.find((p) => p.id === painel.id) : undefined;

  return (
    <Contexto value={{ abrir, fechar }}>
      {children}
      {painel?.tipo === "sacola" && <Sacola />}
      {painel?.tipo === "busca" && <Busca />}
      {painel?.tipo === "menu" && <Menu />}
      {painel?.tipo === "cookies" && <PreferenciasCookies />}
      {produto && <DetalhesProduto key={produto.id} produto={produto} />}
    </Contexto>
  );
}
