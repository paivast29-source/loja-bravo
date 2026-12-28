import { useSyncExternalStore } from "react";

/**
 * Estado salvo no localStorage e compartilhado entre componentes e abas.
 * `validar` recebe o que estava salvo e devolve um valor seguro.
 */
export function criarArmazenamento<T, S>(chave: string, inicial: T, noServidor: S, validar: (v: unknown) => T) {
  let valor = inicial;
  let carregado = false;
  const ouvintes = new Set<() => void>();
  const avisar = () => ouvintes.forEach((f) => f());

  const ler = () => {
    if (!carregado) {
      carregado = true;
      try {
        const salvo = localStorage.getItem(chave);
        valor = salvo ? validar(JSON.parse(salvo)) : inicial;
      } catch {
        valor = inicial; // dado corrompido ou armazenamento bloqueado
      }
    }
    return valor;
  };

  const gravar = (novo: T) => {
    valor = novo;
    carregado = true;
    try {
      localStorage.setItem(chave, JSON.stringify(novo));
    } catch {
      // Sem armazenamento, o estado vale só até fechar a página.
    }
    avisar();
  };

  const assinar = (f: () => void) => {
    const outraAba = (e: StorageEvent) => {
      if (e.key === chave || e.key === null) {
        carregado = false;
        f();
      }
    };
    ouvintes.add(f);
    window.addEventListener("storage", outraAba);
    return () => {
      ouvintes.delete(f);
      window.removeEventListener("storage", outraAba);
    };
  };

  return { ler, gravar, useValor: (): T | S => useSyncExternalStore<T | S>(assinar, ler, () => noServidor) };
}
