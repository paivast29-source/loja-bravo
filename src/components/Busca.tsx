"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { produtos } from "@/data/products";
import { normalizar, reais } from "@/lib/formato";
import { Janela } from "./Janela";
import { usePaineis } from "./Paineis";

export function Busca() {
  const [termo, setTermo] = useState("");
  const { abrir, fechar } = usePaineis();
  const router = useRouter();
  const alvo = normalizar(termo);
  const achados = alvo ? produtos.filter((p) => normalizar(p.nome).includes(alvo)) : [];

  return (
    <Janela titulo="Buscar" formato="topo">
      <div className="conteudo overflow-y-auto py-6">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            fechar();
            router.push(alvo ? `/catalogo?q=${encodeURIComponent(termo.trim())}` : "/catalogo");
          }}
          className="flex gap-3"
        >
          <input
            type="search"
            autoFocus
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            aria-label="Nome da peça"
            placeholder="Nome da peça, ex.: vestido"
            className="campo rounded-full! px-5!"
          />
          <button className="botao">Buscar</button>
        </form>
        <p role="status" className="mt-4 text-sm text-suave">
          {alvo && (achados.length ? `${achados.length} ${achados.length === 1 ? "peça encontrada" : "peças encontradas"}` : "Nenhuma peça com esse nome.")}
        </p>
        <ul className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {achados.slice(0, 6).map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => abrir({ tipo: "produto", id: p.id })} className="flex w-full items-center gap-4 py-3 text-left hover:text-terra">
                <Image src={p.fotos[0]} alt="" width={64} height={84} className="h-21 w-16 rounded-xl bg-creme object-cover" />
                <span>
                  <span className="block">{p.nome}</span>
                  <span className="text-sm text-suave">{reais(p.preco)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Janela>
  );
}
