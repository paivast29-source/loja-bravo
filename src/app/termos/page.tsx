import type { Metadata } from "next";
import { PaginaPolitica } from "@/components/PaginaPolitica";
import { termos } from "@/data/policies";

export const metadata: Metadata = { title: termos.titulo, description: termos.resumo };

export default function Pagina() {
  return <PaginaPolitica politica={termos} />;
}
