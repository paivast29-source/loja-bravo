import { atualizadoEm, type Politica } from "@/data/policies";

export function PaginaPolitica({ politica }: { politica: Politica }) {
  return (
    <article className="conteudo max-w-3xl! pt-14 lg:pt-20">
      <h1 className="text-4xl lg:text-5xl">{politica.titulo}</h1>
      <p className="mt-4 text-lg leading-relaxed">{politica.resumo}</p>
      <p className="mt-3 text-sm text-suave">Atualizada em {atualizadoEm}</p>
      {politica.secoes.map((s) => (
        <section key={s.titulo} className="mt-10">
          <h2 className="text-2xl">{s.titulo}</h2>
          {s.texto.map((t) => <p key={t} className="mt-3 leading-relaxed">{t}</p>)}
        </section>
      ))}
    </article>
  );
}
