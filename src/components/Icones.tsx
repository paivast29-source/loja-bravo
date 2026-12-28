import type { ReactNode } from "react";

const Icone = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className="shrink-0">
    {children}
  </svg>
);

export const IconeSacola = () => <Icone><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 10V6a3 3 0 0 1 6 0v4" /></Icone>;
export const IconeBusca = () => <Icone><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></Icone>;
export const IconeMais = () => <Icone><path d="M12 5v14M5 12h14" /></Icone>;
/** Círculo com seta usado dentro dos botões principais. */
export const Seta = () => <span className="seta"><Icone><path d="m9 5 7 7-7 7" /></Icone></span>;
export const IconeMenu = () => <Icone><path d="M3 7h18M3 12h18M3 17h18" /></Icone>;
export const IconeFechar = () => <Icone><path d="m5 5 14 14M19 5 5 19" /></Icone>;
export const IconeCadeado = () => <Icone><path d="M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3" /></Icone>;
export const IconeEscudo = () => <Icone><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icone>;
export const IconeAparelho = () => <Icone><path d="M3 5h18v12H3zM8 21h8M12 17v4" /></Icone>;
