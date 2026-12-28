/**
 * Animação de entrada: BRAVO surge em uma tela branca e o site aparece.
 * Roda ao abrir ou recarregar o site, não ao trocar de página.
 * É só CSS (tempos em globals.css, em "ABERTURA"), então nunca trava o site.
 */
export function Abertura() {
  return (
    <div className="abertura" aria-hidden="true">
      <p>
        {[..."BRAVO"].map((letra, i) => (
          <span key={i} style={{ animationDelay: `${0.2 + i * 0.16}s` }}>{letra}</span>
        ))}
      </p>
    </div>
  );
}
