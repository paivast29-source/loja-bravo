import type { Metadata } from "next";
import { PaginaPolitica } from "@/components/PaginaPolitica";
import { cookies } from "@/data/policies";

export const metadata: Metadata = { title: cookies.titulo, description: cookies.resumo };

export default function Pagina() {
  return <PaginaPolitica politica={cookies} />;
}
