"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { IconeFechar } from "./Icones";
import { usePaineis } from "./Paineis";

const formatos = {
  direita: "mr-0 ml-auto my-0 h-dvh max-h-none w-full max-w-md sm:my-3 sm:mr-3 sm:h-[calc(100dvh-1.5rem)] sm:rounded-[2rem] animate-[da-direita_.35s_ease-out]",
  esquerda: "ml-3 mr-auto my-3 h-[calc(100dvh-1.5rem)] max-h-none w-[85%] max-w-sm rounded-[2rem] animate-[da-esquerda_.35s_ease-out]",
  topo: "mt-3 mx-auto mb-auto w-[calc(100%-1.5rem)] max-w-7xl max-h-[calc(100dvh-1.5rem)] rounded-[2rem] animate-[surgir_.25s_ease-out]",
  centro: "m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] rounded-[2rem] animate-[surgir_.25s_ease-out]",
  amplo:
    "m-0 h-dvh max-h-none w-full max-w-none md:m-auto md:h-auto md:max-h-[90dvh] md:w-[calc(100%-4rem)] md:max-w-5xl md:rounded-[2rem] animate-[surgir_.25s_ease-out]",
};

/** Base das janelas. O <dialog> nativo já cuida de foco, Esc e leitor de tela. */
export function Janela({ titulo, formato, children }: { titulo: string; formato: keyof typeof formatos; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { fechar } = usePaineis();

  useLayoutEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      onCancel={fechar}
      onClick={(e) => e.target === e.currentTarget && fechar()}
      className={`overflow-hidden bg-white text-tinta ${formatos[formato]}`}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-linha py-2 pr-2 pl-5 sm:pl-6">
          <p className="font-serif text-xl text-cafe">{titulo}</p>
          <button type="button" onClick={fechar} aria-label="Fechar" className="grid size-11 place-items-center rounded-full bg-creme text-cafe transition-colors hover:bg-linha">
            <IconeFechar />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
