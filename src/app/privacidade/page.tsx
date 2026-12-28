import type { Metadata } from "next";
import { PaginaPolitica } from "@/components/PaginaPolitica";
import { privacidade } from "@/data/policies";

export const metadata: Metadata = { title: privacidade.titulo, description: privacidade.resumo };

export default function Pagina() {
  return <PaginaPolitica politica={privacidade} />;
}
