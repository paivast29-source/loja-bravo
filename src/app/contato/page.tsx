import type { Metadata } from "next";
import { FormularioContato } from "@/components/FormularioContato";
import { loja } from "@/data/products";
import { linkWhatsApp } from "@/lib/formato";

export const metadata: Metadata = { title: "Contato", description: "Fale com a BRAVO." };

export default function Pagina() {
  return (
    <div className="conteudo grid gap-12 pt-12 md:grid-cols-2 lg:gap-20 lg:pt-16">
      <div>
        <h1 className="tracking-[-0.01em] text-5xl lg:text-7xl">Contato</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed">Dúvidas sobre tamanho, prazo ou um pedido? Escreva para nós.</p>
        <dl className="mt-10 grid gap-6">
          <div><dt className="text-sm text-suave">WhatsApp</dt><dd className="mt-1"><a href={linkWhatsApp("Olá! Vim pelo site da BRAVO.")} target="_blank" rel="noopener noreferrer" className="link">{loja.whatsappVisivel}</a></dd></div>
          <div><dt className="text-sm text-suave">E-mail</dt><dd className="mt-1"><a href={`mailto:${loja.email}`} className="link">{loja.email}</a></dd></div>
          <div><dt className="text-sm text-suave">Horário de atendimento</dt><dd className="mt-1">{loja.horario}</dd></div>
        </dl>
      </div>
      <FormularioContato />
    </div>
  );
}
