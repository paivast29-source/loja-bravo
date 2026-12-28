import { criarArmazenamento } from "./armazenamento";

/**
 * Escolha de cookies do visitante (LGPD).
 *
 * AO INSTALAR Google Analytics, Meta Pixel etc., carregue o script só se
 * houver permissão, dentro de um componente "use client":
 *
 *   const c = useConsentimento();
 *   if (!c?.analise) return null;      // ou c?.marketing
 *   return <Script src="..." />;
 */
export type Consentimento = { versao: 1; analise: boolean; marketing: boolean; data: string };

// undefined = ainda no servidor | null = visitante ainda não escolheu
const store = criarArmazenamento<Consentimento | null, undefined>("bravo-cookies", null, undefined, (v) => {
  const c = v as Consentimento | null;
  return c?.versao === 1 && typeof c.analise === "boolean" && typeof c.marketing === "boolean" ? c : null;
});

export const useConsentimento = store.useValor;

export const salvarConsentimento = (analise: boolean, marketing: boolean) =>
  store.gravar({ versao: 1, analise, marketing, data: new Date().toISOString() });
