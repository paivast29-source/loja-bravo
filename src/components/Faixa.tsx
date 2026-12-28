import { textos } from "@/data/products";

/** Faixa que desliza sem parar. Pausa ao passar o mouse. Textos em products.ts. */
export function Faixa() {
  const grupo = (oculto: boolean) => (
    <ul aria-hidden={oculto} className="flex shrink-0 items-center">
      {[...textos.faixa, ...textos.faixa].map((t, i) => (
        <li key={i} aria-hidden={i >= textos.faixa.length} className="flex items-center gap-8 pr-8 font-serif text-2xl whitespace-nowrap lg:gap-12 lg:pr-12 lg:text-3xl">
          {t}
          <span className="size-2.5 rounded-full bg-areia" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Informações da loja" className="faixa mx-3 mt-3 overflow-hidden rounded-full bg-cafe py-4 text-white lg:py-5">
      <div className="faixa-trilho flex w-max">
        {grupo(false)}
        {grupo(true)}
      </div>
    </section>
  );
}
