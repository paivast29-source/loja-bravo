"use client";

import Image from "next/image";
import { useState } from "react";
import { guiaDeMedidas, type Produto } from "@/data/products";
import { reais } from "@/lib/formato";
import { adicionar } from "@/lib/sacola";
import { Seta } from "./Icones";
import { Janela } from "./Janela";
import { usePaineis } from "./Paineis";

const opcao = "min-h-12 min-w-14 rounded-full border px-3 text-sm transition-colors border-areia hover:border-cafe aria-pressed:border-cafe aria-pressed:bg-cafe aria-pressed:text-white";

export function DetalhesProduto({ produto: p }: { produto: Produto }) {
  const { abrir } = usePaineis();
  const [foto, setFoto] = useState(0);
  const [cor, setCor] = useState(p.cores[0].nome);
  const [tamanho, setTamanho] = useState(p.tamanhos.length === 1 ? p.tamanhos[0] : "");
  const [erro, setErro] = useState(false);
  const guia = guiaDeMedidas[p.categoria];

  const incluir = () => {
    if (!tamanho) return setErro(true);
    adicionar({ id: p.id, tamanho, cor });
    abrir({ tipo: "sacola" });
  };

  return (
    <Janela titulo="Detalhes da peça" formato="amplo">
      <div className="min-h-0 flex-1 overflow-y-auto md:grid md:grid-cols-2">
        <div className="bg-creme">
          <div className="relative aspect-4/5">
            <Image src={p.fotos[foto]} alt={p.nome} fill loading="eager" sizes="(min-width: 768px) 512px, 100vw" className="object-cover" />
          </div>
          {p.fotos.length > 1 && (
            <div className="flex gap-2 p-3">
              {p.fotos.map((f, i) => (
                <button key={f} type="button" onClick={() => setFoto(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={foto === i} className="relative h-20 w-16 overflow-hidden rounded-xl border-2 border-transparent aria-pressed:border-cafe">
                  <Image src={f} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col gap-6 px-5 py-7 sm:px-8 lg:px-10">
          <div>
            <h2 className="text-3xl leading-tight lg:text-4xl">{p.nome}</h2>
            <p className="mt-2 text-xl">{reais(p.preco)}</p>
          </div>
          <p className="leading-relaxed">{p.descricao}</p>

          <div>
            <p className="mb-2 text-sm">Cor: <strong className="font-medium">{cor}</strong></p>
            {p.cores.length > 1 && (
              <div className="flex gap-2">
                {p.cores.map((c) => (
                  <button key={c.nome} type="button" onClick={() => setCor(c.nome)} aria-label={c.nome} aria-pressed={cor === c.nome} className="size-11 rounded-full border border-transparent p-1 aria-pressed:border-cafe">
                    <span className="block size-full rounded-full border border-areia" style={{ background: c.hex }} />
                  </button>
                ))}
              </div>
            )}
            {cor !== p.cores[0].nome && <p className="mt-2 text-sm text-suave">A foto mostra a peça na cor {p.cores[0].nome}.</p>}
          </div>

          <div>
            <p className="mb-2 text-sm">Tamanho</p>
            <div className="flex flex-wrap gap-2">
              {p.tamanhos.map((t) => (
                <button key={t} type="button" aria-pressed={tamanho === t} onClick={() => { setTamanho(t); setErro(false); }} className={opcao}>{t}</button>
              ))}
            </div>
            <p role="alert" className="mt-2 text-sm text-[#9b2c1c]">{erro && "Escolha um tamanho para continuar."}</p>
          </div>

          <button type="button" onClick={incluir} className="botao">Adicionar à sacola<Seta /></button>

          <div className="border-t border-linha">
            <p className="border-b border-linha py-4 text-sm">Composição: {p.composicao}</p>
            {guia && (
              <details className="border-b border-linha">
                <summary className="py-4 text-sm">Guia de medidas</summary>
                <table className="mb-3 w-full text-left text-sm tabular-nums">
                  <thead><tr>{guia.colunas.map((c) => <th key={c} scope="col" className="border-b border-linha py-2 font-medium">{c}</th>)}</tr></thead>
                  <tbody>{guia.linhas.map((l) => <tr key={l[0]}>{l.map((v, i) => <td key={i} className="py-2">{v}</td>)}</tr>)}</tbody>
                </table>
                <p className="pb-4 text-sm text-suave">Medidas em centímetros. Entre dois tamanhos, prefira o maior.</p>
              </details>
            )}
          </div>
        </div>
      </div>
    </Janela>
  );
}
