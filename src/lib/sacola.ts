import { produtos, type Produto } from "@/data/products";
import { criarArmazenamento } from "./armazenamento";
import { linkWhatsApp, reais } from "./formato";

export type Item = { id: string; tamanho: string; cor: string; quantidade: number };
export type Linha = Item & { produto: Produto; chave: string };

export const MAXIMO = 10;
const VAZIA: Item[] = [];
const chaveDe = (i: Omit<Item, "quantidade">) => `${i.id}|${i.tamanho}|${i.cor}`;

const store = criarArmazenamento<Item[], Item[]>("bravo-sacola", VAZIA, VAZIA, (v) => {
  if (!Array.isArray(v)) return VAZIA;
  // Descarta peças que saíram do catálogo ou mudaram de tamanho/cor.
  return v.filter((i): i is Item => {
    const p = produtos.find((x) => x.id === i?.id);
    return (
      !!p &&
      p.tamanhos.includes(i.tamanho) &&
      p.cores.some((c) => c.nome === i.cor) &&
      Number.isInteger(i.quantidade) &&
      i.quantidade >= 1 &&
      i.quantidade <= MAXIMO
    );
  });
});

export function adicionar(novo: Omit<Item, "quantidade">) {
  const itens = store.ler();
  const chave = chaveDe(novo);
  const existe = itens.some((i) => chaveDe(i) === chave);
  store.gravar(
    existe
      ? itens.map((i) => (chaveDe(i) === chave ? { ...i, quantidade: Math.min(MAXIMO, i.quantidade + 1) } : i))
      : [...itens, { ...novo, quantidade: 1 }],
  );
}

/** Quantidade 0 remove o item. */
export function mudarQuantidade(chave: string, quantidade: number) {
  store.gravar(
    store
      .ler()
      .map((i) => (chaveDe(i) === chave ? { ...i, quantidade: Math.min(MAXIMO, quantidade) } : i))
      .filter((i) => i.quantidade > 0),
  );
}

export function useSacola() {
  const linhas: Linha[] = store.useValor().flatMap((i) => {
    const produto = produtos.find((p) => p.id === i.id);
    return produto ? [{ ...i, produto, chave: chaveDe(i) }] : [];
  });
  return {
    linhas,
    total: linhas.reduce((s, l) => s + l.quantidade, 0),
    subtotal: linhas.reduce((s, l) => s + l.quantidade * l.produto.preco, 0),
  };
}

/** Texto do pedido enviado pelo WhatsApp. */
export function linkDoPedido(linhas: Linha[], subtotal: number) {
  const itens = linhas.map(
    (l) => `${l.quantidade}x ${l.produto.nome} (${l.cor}, tamanho ${l.tamanho}): ${reais(l.quantidade * l.produto.preco)}`,
  );
  return linkWhatsApp(["Olá! Quero fazer este pedido na BRAVO:", "", ...itens, "", `Subtotal: ${reais(subtotal)} (sem frete)`].join("\n"));
}
