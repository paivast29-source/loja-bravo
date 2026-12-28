import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Seta } from "@/components/Icones";
import { colecoes } from "@/data/products";

export const metadata: Metadata = { title: "Coleções", description: "Conheça as coleções BRAVO." };

export default function Pagina() {
  return (
    <div className="conteudo pt-12 lg:pt-16">
      <h1 className="tracking-[-0.01em] mb-10 text-5xl lg:text-7xl">Coleções</h1>
      <ul className="grid gap-14 md:grid-cols-3 md:gap-6">
        {colecoes.map((c, i) => (
          <li key={c.id} className="revelar">
            <Link href={`/catalogo?colecao=${c.id}`} className="group block">
              <span className="relative block aspect-3/4 overflow-hidden rounded-[2rem] bg-creme">
                <Image src={c.imagem} alt="" fill loading={i === 0 ? "eager" : "lazy"} sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-106" />
              </span>
              <h2 className="mt-5 text-3xl">{c.nome}</h2>
              <p className="mt-2 max-w-sm leading-relaxed">{c.descricao}</p>
              <span className="botao-claro mt-5">Ver peças<Seta /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
