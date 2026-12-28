import Link from "next/link";
import { temDadosDaEmpresa } from "@/data/policies";
import { loja } from "@/data/products";
import { BotaoPreferencias } from "./Cookies";
import { linkWhatsApp } from "@/lib/formato";
import { navegacao } from "@/lib/navegacao";
import { LogoPaiva } from "./LogoPaiva";
import { IconeAparelho, IconeCadeado, IconeEscudo } from "./Icones";

const politicas = [
  { href: "/privacidade", nome: "Política de Privacidade" },
  { href: "/cookies", nome: "Política de Cookies" },
  { href: "/termos", nome: "Termos de Uso" },
  { href: "/trocas", nome: "Trocas e Devoluções" },
];

const selos = [
  { icone: <IconeCadeado />, titulo: "Conexão segura", texto: "Navegação protegida por SSL/HTTPS" },
  { icone: <IconeEscudo />, titulo: "Dados protegidos", texto: "Tratamento conforme a LGPD" },
  { icone: <IconeAparelho />, titulo: "Ambiente seguro", texto: "Não pedimos senha nem cartão" },
];

export function Rodape() {
  const redes = [
    { nome: "Instagram", href: loja.instagram },
    { nome: "TikTok", href: loja.tiktok },
  ].filter((r) => r.href);
  const item = "block py-1.5 hover:underline";

  return (
    <footer className="mx-3 mt-24 mb-3 rounded-[2.5rem] bg-creme text-sm lg:mt-32 overflow-hidden lg:rounded-[3.5rem]">
      <div className="conteudo grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className="font-serif text-3xl tracking-[0.12em] text-cafe">BRAVO</p>
          <p className="mt-3 max-w-xs leading-relaxed text-suave">{loja.descricao}</p>
          <p className="mt-3 text-cafe">Por {loja.proprietaria}</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="mb-2 text-lg">Navegação</h2>
          {navegacao.map((l) => <Link key={l.href} href={l.href} className={item}>{l.nome}</Link>)}
        </nav>
        <nav aria-label="Políticas">
          <h2 className="mb-2 text-lg">Políticas</h2>
          {politicas.map((l) => <Link key={l.href} href={l.href} className={item}>{l.nome}</Link>)}
          <BotaoPreferencias />
        </nav>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-2 text-lg">Atendimento</h2>
          <a href={linkWhatsApp("Olá! Vim pelo site da BRAVO.")} target="_blank" rel="noopener noreferrer" className={item}>WhatsApp {loja.whatsappVisivel}</a>
          <a href={`mailto:${loja.email}`} className={item}>{loja.email}</a>
          <p className="py-1.5">{loja.horario}</p>
          {redes.map((r) => <a key={r.nome} href={r.href} target="_blank" rel="noopener noreferrer" className={item}>{r.nome}</a>)}
        </div>
      </div>
      <div className="conteudo">
        <ul className="grid gap-5 border-t border-linha py-8 sm:grid-cols-3">
          {selos.map((s) => (
            <li key={s.titulo} className="flex items-center gap-3 text-cafe">
              {s.icone}
              <span>
                <span className="block font-medium">{s.titulo}</span>
                <span className="text-suave">{s.texto}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 border-t border-linha py-6 text-suave sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© BRAVO — Todos os direitos reservados</p>
          {temDadosDaEmpresa && <p>{loja.razaoSocial}, CNPJ {loja.cnpj}</p>}
          <a
            href="https://paivast.com.br/"
            target="_blank"
            rel="noopener"
            aria-label="Site feito pela Paiva (abre em nova aba)"
            className="-my-3 inline-flex min-h-11 items-center gap-2 self-start text-cafe transition-colors hover:text-terra sm:self-auto"
          >
            <span className="text-xs text-suave">Site por</span>
            <LogoPaiva />
          </a>
        </div>
      </div>
      <p aria-hidden="true" className="-mb-[5vw] text-center font-serif text-[27vw] leading-[0.95] tracking-[-0.02em] text-linha select-none">BRAVO</p>
    </footer>
  );
}
