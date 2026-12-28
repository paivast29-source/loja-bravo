"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { reais } from "@/lib/formato";
import { linkDoPedido, MAXIMO, mudarQuantidade, useSacola } from "@/lib/sacola";
import { Seta } from "./Icones";
import { Janela } from "./Janela";
import { usePaineis } from "./Paineis";

const passo = "grid size-10 place-items-center rounded-full text-lg text-cafe hover:bg-creme disabled:opacity-35";

export function Sacola() {
  const { linhas, total, subtotal } = useSacola();
  const { fechar } = usePaineis();
  const [resumo, setResumo] = useState(false);

  if (!linhas.length)
    return (
      <Janela titulo="Sacola" formato="direita">
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
          <p>Sua sacola está vazia.</p>
          <Link href="/catalogo" onClick={fechar} className="botao">Explorar catálogo<Seta /></Link>
        </div>
      </Janela>
    );

  return (
    <Janela titulo={resumo ? "Resumo do pedido" : `Sacola (${total})`} formato="direita">
      <ul className="flex-1 divide-y divide-linha overflow-y-auto px-5 sm:px-6">
        {linhas.map((l) => (
          <li key={l.chave} className="flex gap-4 py-5">
            {!resumo && <Image src={l.produto.fotos[0]} alt="" width={88} height={116} className="h-29 w-22 shrink-0 rounded-2xl bg-creme object-cover" />}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex justify-between gap-3">
                <p>{resumo && `${l.quantidade}x `}{l.produto.nome}</p>
                <p className="shrink-0 tabular-nums">{reais(l.produto.preco * l.quantidade)}</p>
              </div>
              <p className="text-sm text-suave">{l.cor}, tamanho {l.tamanho}</p>
              {!resumo && (
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-full border border-linha">
                    <button type="button" className={passo} aria-label={`Diminuir ${l.produto.nome}`} onClick={() => mudarQuantidade(l.chave, l.quantidade - 1)}>−</button>
                    <span className="w-7 text-center text-sm tabular-nums" aria-label="Quantidade">{l.quantidade}</span>
                    <button type="button" className={passo} aria-label={`Aumentar ${l.produto.nome}`} disabled={l.quantidade >= MAXIMO} onClick={() => mudarQuantidade(l.chave, l.quantidade + 1)}>+</button>
                  </div>
                  <button type="button" className="link min-h-10 text-sm" aria-label={`Remover ${l.produto.nome}`} onClick={() => mudarQuantidade(l.chave, 0)}>Remover</button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="shrink-0 border-t border-linha bg-creme px-5 py-5 sm:px-6">
        <div className="flex justify-between text-lg">
          <span>Subtotal</span>
          <span className="font-medium tabular-nums">{reais(subtotal)}</span>
        </div>
        <p className="mt-1 text-sm text-suave">
          {resumo ? "O pedido segue pelo WhatsApp. Frete, prazo e pagamento são combinados na conversa." : "Frete combinado no atendimento."}
        </p>
        {resumo ? (
          <div className="mt-4 grid gap-2">
            <a href={linkDoPedido(linhas, subtotal)} target="_blank" rel="noopener noreferrer" className="botao">Enviar pelo WhatsApp<Seta /></a>
            <button type="button" onClick={() => setResumo(false)} className="link min-h-11 text-sm">Voltar à sacola</button>
          </div>
        ) : (
          <button type="button" onClick={() => setResumo(true)} className="botao mt-4 w-full">Finalizar pedido<Seta /></button>
        )}
      </div>
    </Janela>
  );
}
