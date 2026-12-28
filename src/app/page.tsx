import Image from "next/image";
import Link from "next/link";
import { Grade } from "@/components/CardProduto";
import { Faixa } from "@/components/Faixa";
import { Seta } from "@/components/Icones";
import { categorias, loja, produtos, textos } from "@/data/products";

// Mosaico: a 1ª categoria é a maior, a 2ª é alta e as outras duas se empilham.
const mosaico = ["lg:col-span-2 lg:row-span-2", "lg:row-span-2", "", ""];

export default function Inicio() {
  const { hero, institucional } = textos;
  return (
    <>
      {/* A margem negativa faz o menu flutuar sobre o banner. */}
      <section
        className="relative mx-3 -mt-19 grid overflow-hidden rounded-[2.5rem] lg:min-h-[calc(100dvh-1.5rem)] lg:grid-cols-[2fr_3fr] lg:rounded-[3.5rem]"
        style={{ backgroundColor: hero.corDeFundo }}
      >
        <div className="brilho" aria-hidden="true" />
        <div className="hero-foto relative mt-8 h-[58dvh] min-h-80 md:h-auto md:min-h-0 lg:mt-0 lg:order-2">
          <Image src={hero.imagem} alt={hero.descricaoImagem} fill preload sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[50%_0%] md:object-[50%_20%]" />
        </div>
        <div className="relative z-10 flex flex-col items-start justify-center px-5 pt-2 pb-9 text-white sm:px-8 md:pb-14 lg:pt-24 lg:pb-9 lg:pl-[max(3rem,calc((100vw-80rem)/2+1.25rem))]">
          <h1 className="text-[clamp(3rem,6.2vw,5.75rem)] leading-[0.98] tracking-[-0.02em] text-white lg:w-[5.4em]">{hero.titulo}</h1>
          <p className="mt-5 max-w-sm text-lg leading-relaxed">{hero.subtitulo}</p>
          <Link href="/catalogo" className="botao-claro mt-8">{hero.botao}<Seta /></Link>
        </div>
      </section>

      <Faixa />

      <section className="conteudo pt-20 lg:pt-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
          <h2 className="text-4xl tracking-[-0.01em] lg:text-6xl">Lançamentos</h2>
          <Link href="/catalogo" className="botao-claro shrink-0">Ver tudo<Seta /></Link>
        </div>
        <div className="md:[&>ul]:grid-cols-4">
          <Grade produtos={produtos.filter((p) => p.destaque).slice(0, 4)} />
        </div>
      </section>

      <section className="conteudo pt-24 lg:pt-32">
        <h2 className="mb-8 text-4xl tracking-[-0.01em] lg:mb-10 lg:text-6xl">Categorias</h2>
        <ul className="grid grid-cols-2 gap-3 lg:h-[44rem] lg:grid-cols-4 lg:grid-rows-2 lg:gap-4">
          {categorias.map((c, i) => (
            <li key={c.id} className={`revelar ${mosaico[i] ?? ""}`}>
              <Link href={`/catalogo?categoria=${c.id}`} className="group relative block aspect-3/4 overflow-hidden rounded-[2rem] bg-creme lg:aspect-auto lg:h-full">
                <Image src={c.imagem} alt="" fill sizes="(min-width: 1024px) 50vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-cafe transition-colors duration-300 group-hover:bg-cafe group-hover:text-white lg:bottom-4 lg:left-4 lg:px-5">{c.nome}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="revelar mx-3 mt-24 grid gap-3 rounded-[2.5rem] bg-cafe p-3 text-white md:grid-cols-[2fr_3fr] lg:mt-32 lg:rounded-[3.5rem]">
        <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] md:aspect-auto md:min-h-[36rem] lg:min-h-[46rem] lg:rounded-[2.75rem]">
          <Image src={institucional.imagem} alt={institucional.descricaoImagem} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_5%]" />
        </div>
        <div className="flex flex-col items-start justify-center px-4 py-10 sm:px-8 lg:px-16">
          <h2 className="text-4xl leading-[1.05] tracking-[-0.01em] text-white lg:text-6xl">{institucional.titulo}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{institucional.texto}</p>
          <p className="mt-6 font-serif text-2xl">{loja.proprietaria}</p>
          <p className="text-sm text-linha">Proprietária da BRAVO</p>
          <Link href="/sobre" className="botao-claro mt-8">{institucional.botao}<Seta /></Link>
        </div>
      </section>
    </>
  );
}
