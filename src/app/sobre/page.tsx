import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Seta } from "@/components/Icones";
import { loja, textos } from "@/data/products";

export const metadata: Metadata = { title: "Sobre", description: "Conheça a BRAVO." };

export default function Pagina() {
  const { sobre } = textos;
  return (
    <div className="conteudo grid gap-10 pt-12 md:grid-cols-2 lg:gap-20 lg:pt-16">
      <div className="relative aspect-4/5 overflow-hidden rounded-[2.5rem] bg-creme lg:rounded-[3.5rem]">
        <Image src={sobre.imagem} alt={sobre.descricaoImagem} fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="self-center">
        <h1 className="tracking-[-0.01em] text-4xl leading-tight lg:text-6xl">{sobre.titulo}</h1>
        {sobre.paragrafos.map((p) => <p key={p} className="mt-6 max-w-lg text-lg leading-relaxed">{p}</p>)}
        <p className="mt-8 font-serif text-3xl text-cafe">{loja.proprietaria}</p>
        <p className="text-sm text-suave">Proprietária da BRAVO</p>
        <Link href="/colecoes" className="botao mt-10">Ver coleções<Seta /></Link>
      </div>
    </div>
  );
}
