import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <div className="conteudo flex flex-col items-center py-32 text-center">
      <h1 className="text-4xl">Página não encontrada</h1>
      <p className="mt-4">O endereço mudou ou não existe mais.</p>
      <Link href="/catalogo" className="botao mt-8">Ir para o catálogo</Link>
    </div>
  );
}
