"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categorias, colecoes, produtos, tamanhosDoFiltro } from "@/data/products";
import { normalizar } from "@/lib/formato";
import { Grade } from "./CardProduto";

const chip = "min-h-11 shrink-0 rounded-full border px-5 text-sm transition-colors border-linha hover:border-cafe aria-pressed:border-cafe aria-pressed:bg-cafe aria-pressed:text-white";

/** Os filtros ficam no endereço da página: dá para compartilhar o link e usar o botão voltar. */
export function Catalogo() {
  const params = useSearchParams();
  const router = useRouter();
  const categoria = params.get("categoria");
  const tamanho = params.get("tamanho");
  const ordem = params.get("ordem");
  const busca = params.get("q");
  const colecao = colecoes.find((c) => c.id === params.get("colecao"));

  const mudar = (nome: string, valor: string | null) => {
    const novos = new URLSearchParams(params);
    if (valor) novos.set(nome, valor);
    else novos.delete(nome);
    router.replace(`/catalogo${novos.size ? `?${novos}` : ""}`, { scroll: false });
  };

  const lista = produtos.filter(
    (p) =>
      (!categoria || p.categoria === categoria) &&
      (!colecao || p.colecao === colecao.id) &&
      (!tamanho || p.tamanhos.includes(tamanho)) &&
      (!busca || normalizar(p.nome).includes(normalizar(busca))),
  );
  if (ordem === "menor") lista.sort((a, b) => a.preco - b.preco);
  if (ordem === "maior") lista.sort((a, b) => b.preco - a.preco);

  const filtrado = categoria || tamanho || colecao || busca;

  return (
    <>
      <div className="flex flex-col gap-5 pb-3 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" className={chip} aria-pressed={!categoria} onClick={() => mudar("categoria", null)}>Todas</button>
          {categorias.map((c) => (
            <button key={c.id} type="button" className={chip} aria-pressed={categoria === c.id} onClick={() => mudar("categoria", c.id)}>{c.nome}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <div role="group" aria-label="Tamanho" className="flex items-center gap-2">
            <span className="mr-1 text-sm">Tamanho</span>
            {tamanhosDoFiltro.map((t) => (
              <button key={t} type="button" className={`${chip} px-0! w-11`} aria-pressed={tamanho === t} onClick={() => mudar("tamanho", tamanho === t ? null : t)}>{t}</button>
            ))}
          </div>
          <label className="flex items-center gap-3 text-sm">
            Ordenar
            <select value={ordem ?? ""} onChange={(e) => mudar("ordem", e.target.value || null)} className="min-h-11 rounded-full border border-linha bg-white px-4">
              <option value="">Seleção BRAVO</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex min-h-11 flex-wrap items-center gap-x-5 py-4 text-sm text-suave">
        <p role="status">
          {lista.length} {lista.length === 1 ? "peça" : "peças"}
          {colecao && ` na coleção ${colecao.nome}`}
          {busca && ` para “${busca}”`}
        </p>
        {filtrado && <button type="button" onClick={() => router.replace("/catalogo", { scroll: false })} className="link min-h-11 text-cafe">Limpar filtros</button>}
      </div>

      {lista.length ? (
        <Grade produtos={lista} adiantar />
      ) : (
        <p className="py-20 text-center">Nenhuma peça com esses filtros. Tente outro tamanho ou categoria.</p>
      )}
    </>
  );
}
