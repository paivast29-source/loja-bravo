"use client";

import Link from "next/link";
import { navegacao } from "@/lib/navegacao";
import { Janela } from "./Janela";
import { usePaineis } from "./Paineis";

export function Menu() {
  const { fechar } = usePaineis();
  return (
    <Janela titulo="Menu" formato="esquerda">
      <nav aria-label="Menu" className="flex flex-col px-5 py-4">
        {navegacao.map((l) => (
          <Link key={l.href} href={l.href} onClick={fechar} className="border-b border-linha py-4 text-lg">
            {l.nome}
          </Link>
        ))}
      </nav>
    </Janela>
  );
}
