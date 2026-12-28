import { loja } from "@/data/products";

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const reais = (valor: number) => moeda.format(valor);

/** Remove acentos e maiúsculas, para a busca achar "calca" em "Calça". */
export const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;
