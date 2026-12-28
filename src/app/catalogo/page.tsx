import type { Metadata } from "next";
import { Suspense } from "react";
import { Grade } from "@/components/CardProduto";
import { Catalogo } from "@/components/Catalogo";
import { produtos } from "@/data/products";

export const metadata: Metadata = { title: "Catálogo", description: "Camisetas, calças, vestidos e acessórios BRAVO." };

export default function Pagina() {
  return (
    <div className="conteudo pt-12 lg:pt-16">
      <h1 className="tracking-[-0.01em] mb-8 text-5xl lg:text-7xl">Catálogo</h1>
      <Suspense fallback={<div className="pt-52 lg:pt-36"><Grade produtos={produtos} adiantar /></div>}>
        <Catalogo />
      </Suspense>
    </div>
  );
}
