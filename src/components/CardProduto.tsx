"use client";

import Image from "next/image";
import { useState } from "react";
import type { Produto } from "@/data/products";
import { reais } from "@/lib/formato";
import { adicionar } from "@/lib/sacola";
import { IconeMais } from "./Icones";
import { usePaineis } from "./Paineis";

const tamanhoDaFoto = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

export function CardProduto({ produto: p, adiantar }: { produto: Produto; adiantar?: boolean }) {
  const { abrir } = usePaineis();
  const [escolhendo, setEscolhendo] = useState(false);
  const [foto, segunda] = p.fotos;

  const incluir = (tamanho: string) => {
    adicionar({ id: p.id, tamanho, cor: p.cores[0].nome });
    setEscolhendo(false);
    abrir({ tipo: "sacola" });
  };

  return (
    <article className="group relative">
      <div className="grid">
        {/* O after: estende o clique para o card inteiro, inclusive nome e preço. */}
        <button
          type="button"
          onClick={() => abrir({ tipo: "produto", id: p.id })}
          aria-label={`Ver detalhes: ${p.nome}`}
          className="rounded-[2rem] [grid-area:1/1] after:absolute after:inset-0"
        >
          <span className="relative block aspect-3/4 isolate overflow-hidden rounded-[2rem] bg-linha/60">
            <Image
              src={foto}
              alt={p.nome}
              loading={adiantar ? "eager" : "lazy"}
              fill
              sizes={tamanhoDaFoto}
              className="object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {segunda && (
              <Image src={segunda} alt="" fill sizes={tamanhoDaFoto} className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            )}
          </span>
        </button>
        <div className={`relative z-10 m-2 self-end [grid-area:1/1] sm:m-3 ${escolhendo ? "" : "justify-self-end"}`}>
          {escolhendo ? (
            <div role="group" aria-label={`Tamanho de ${p.nome}`} className="flex animate-[surgir_.2s_ease-out] rounded-full bg-white p-1">
              {p.tamanhos.map((t, i) => (
                <button key={t} type="button" autoFocus={i === 0} onClick={() => incluir(t)} aria-label={`Adicionar tamanho ${t}`} className="h-10 flex-1 rounded-full text-sm transition-colors hover:bg-cafe hover:text-white">
                  {t}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => (p.tamanhos.length === 1 ? incluir(p.tamanhos[0]) : setEscolhendo(true))}
              aria-label={`Adicionar ${p.nome} à sacola`}
              className="grid size-12 place-items-center rounded-full bg-cafe text-white transition duration-300 hover:rotate-90 hover:bg-white hover:text-cafe"
            >
              <IconeMais />
            </button>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-x-4 px-1 text-[15px] leading-snug lg:flex-row lg:justify-between">
        <p>{p.nome}</p>
        <p className="shrink-0 font-medium text-cafe">{reais(p.preco)}</p>
      </div>
    </article>
  );
}

/** `adiantar`: carrega já as primeiras fotos, quando a grade abre no topo da página. */
export function Grade({ produtos, adiantar }: { produtos: Produto[]; adiantar?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12">
      {produtos.map((p, i) => (
        <li key={p.id} className="revelar"><CardProduto produto={p} adiantar={adiantar && i < 4} /></li>
      ))}
    </ul>
  );
}
