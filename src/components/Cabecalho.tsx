"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navegacao } from "@/lib/navegacao";
import { useSacola } from "@/lib/sacola";
import { IconeBusca, IconeMenu, IconeSacola } from "./Icones";
import { usePaineis } from "./Paineis";


const icone = "relative grid size-11 place-items-center rounded-full text-cafe transition-colors hover:bg-creme";

export function Cabecalho() {
  const rota = usePathname();
  const { abrir } = usePaineis();
  const { total } = useSacola();

  return (
    <header className="sticky top-3 z-30 mx-auto mt-6 w-[calc(100%-2.5rem)] max-w-7xl rounded-full bg-white/90 shadow-[0_6px_24px_rgb(62_39_35/0.08)] backdrop-blur-lg sm:w-[calc(100%-4rem)]">
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-2.5">
        <button type="button" onClick={() => abrir({ tipo: "menu" })} aria-label="Abrir menu" className={`${icone} lg:hidden`}>
          <IconeMenu />
        </button>
        <nav aria-label="Principal" className="hidden gap-1 text-sm lg:flex">
          {navegacao.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={rota === l.href ? "page" : undefined}
              className="rounded-full px-4 py-2.5 text-tinta transition-colors hover:bg-creme aria-[current=page]:bg-linha aria-[current=page]:text-cafe"
            >
              {l.nome}
            </Link>
          ))}
        </nav>
        <Link href="/" aria-label="BRAVO, página inicial" className="font-serif text-3xl tracking-[0.12em] text-cafe">
          BRAVO
        </Link>
        <div className="flex justify-end">
          <button type="button" onClick={() => abrir({ tipo: "busca" })} aria-label="Buscar" className={icone}>
            <IconeBusca />
          </button>
          <button
            type="button"
            onClick={() => abrir({ tipo: "sacola" })}
            aria-label={`Abrir sacola, ${total} ${total === 1 ? "item" : "itens"}`}
            className={icone}
          >
            <IconeSacola />
            {total > 0 && (
              <span className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-cafe px-1 text-[11px] font-medium text-white">
                {total}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
