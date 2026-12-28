"use client";

import { linkWhatsApp } from "@/lib/formato";
import { Seta } from "./Icones";

/** Não envia nada a um servidor: abre o WhatsApp com a mensagem pronta. */
export function FormularioContato() {
  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const dados = new FormData(e.currentTarget);
        window.open(linkWhatsApp(`Olá! Meu nome é ${dados.get("nome")}.\n\n${dados.get("mensagem")}`), "_blank", "noopener,noreferrer");
      }}
    >
      <label className="grid gap-2 text-sm">Nome<input name="nome" required autoComplete="name" maxLength={80} className="campo" /></label>
      <label className="grid gap-2 text-sm">Mensagem<textarea name="mensagem" required rows={6} maxLength={1000} className="campo py-3" /></label>
      <button className="botao sm:justify-self-start">Continuar no WhatsApp<Seta /></button>
    </form>
  );
}
