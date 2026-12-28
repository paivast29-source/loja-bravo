import type { Metadata } from "next";
import { PaginaPolitica } from "@/components/PaginaPolitica";
import { trocas } from "@/data/policies";

export const metadata: Metadata = { title: trocas.titulo, description: trocas.resumo };

export default function Pagina() {
  return <PaginaPolitica politica={trocas} />;
}
