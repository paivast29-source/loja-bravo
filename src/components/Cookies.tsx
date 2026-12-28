"use client";

import Link from "next/link";
import { useState } from "react";
import { salvarConsentimento, useConsentimento } from "@/lib/consentimento";
import { Janela } from "./Janela";
import { usePaineis } from "./Paineis";

/** Aparece até o visitante escolher. Recusar é tão fácil quanto aceitar. */
export function BannerCookies() {
  const consentimento = useConsentimento();
  const { abrir } = usePaineis();
  if (consentimento !== null) return null;

  return (
    <section aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-7xl rounded-[2rem] bg-white shadow-[0_8px_40px_rgb(62_39_35/0.18)]">
      <div className="conteudo flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <p className="max-w-2xl text-sm leading-relaxed">
          Usamos cookies essenciais para a sacola funcionar. Com a sua permissão, também poderemos usar cookies de análise e marketing.{" "}
          <Link href="/cookies" className="link">Política de Cookies</Link>
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex">
          <button type="button" className="botao px-3! sm:px-5! sm:order-3" onClick={() => salvarConsentimento(true, true)}>Aceitar todos</button>
          <button type="button" className="botao px-3! sm:px-5! sm:order-2" onClick={() => salvarConsentimento(false, false)}>Apenas essenciais</button>
          <button type="button" className="link col-span-2 min-h-11 px-3 text-sm sm:order-1" onClick={() => abrir({ tipo: "cookies" })}>Gerenciar preferências</button>
        </div>
      </div>
    </section>
  );
}

const opcoes = [
  { id: "essenciais", nome: "Essenciais", texto: "Guardam a sacola e esta escolha. Sempre ativos." },
  { id: "analise", nome: "Análise", texto: "Ajudam a entender como o site é usado." },
  { id: "marketing", nome: "Marketing", texto: "Permitem mostrar anúncios do seu interesse." },
] as const;

export function PreferenciasCookies() {
  const atual = useConsentimento();
  const { fechar } = usePaineis();
  const [escolha, setEscolha] = useState({ essenciais: true, analise: atual?.analise ?? false, marketing: atual?.marketing ?? false });

  return (
    <Janela titulo="Preferências de cookies" formato="centro">
      <form
        className="overflow-y-auto px-5 pb-6 sm:px-6"
        onSubmit={(e) => {
          e.preventDefault();
          salvarConsentimento(escolha.analise, escolha.marketing);
          fechar();
        }}
      >
        {opcoes.map((o) => (
          <label key={o.id} className="flex items-center justify-between gap-6 border-b border-linha py-5">
            <span>
              <span className="block font-medium">{o.nome}</span>
              <span className="text-sm text-suave">{o.texto}</span>
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={escolha[o.id]}
              disabled={o.id === "essenciais"}
              onChange={(e) => setEscolha({ ...escolha, [o.id]: e.target.checked })}
              className="relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-terra transition-colors before:absolute before:top-1 before:left-1 before:size-5 before:rounded-full before:bg-white before:transition-transform checked:bg-cafe checked:before:translate-x-5 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </label>
        ))}
        <button className="botao mt-6 w-full">Salvar preferências</button>
      </form>
    </Janela>
  );
}

export function BotaoPreferencias() {
  const { abrir } = usePaineis();
  return <button type="button" onClick={() => abrir({ tipo: "cookies" })} className="py-1.5 text-left hover:underline">Preferências de cookies</button>;
}
