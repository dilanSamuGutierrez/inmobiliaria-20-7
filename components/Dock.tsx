"use client";

import { useEffect, useState } from "react";
import { AGENCIA } from "@/lib/data";

const PUNTOS = [
  { id: "top", t: "Inicio" },
  { id: "obra", t: "Cómo trabajamos" },
  { id: "pisos", t: "En venta" },
  { id: "valorar", t: "Valorar" },
  { id: "dudas", t: "Dudas" }
];

export default function Dock() {
  const [activo, setActivo] = useState("top");
  const [arriba, setArriba] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setArriba(window.scrollY > 800);
      let actual = "top";
      PUNTOS.forEach((p) => {
        const nodo = document.getElementById(p.id);
        if (nodo && nodo.getBoundingClientRect().top <= window.innerHeight * 0.4) actual = p.id;
      });
      setActivo(actual);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[80] flex justify-center px-3 md:bottom-5">
        <nav className="vidrio pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 shadow-celda">
          {PUNTOS.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors md:px-4 md:text-[13px] ${
                activo === p.id ? "bg-tinta text-white" : "text-tinta/70 hover:bg-tinta/5"
              }`}
            >
              {p.t}
            </a>
          ))}
          <a
            href={`https://wa.me/${AGENCIA.whatsapp}?text=${encodeURIComponent("Hola Vega Turia, quiero valorar mi vivienda en")}`}
            target="_blank"
            rel="noreferrer"
            className="ml-1 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-salvia px-3.5 py-2 text-[12px] font-semibold text-tinta transition-colors hover:bg-acero hover:text-white md:text-[13px]"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.8 14.16c-.24.68-1.42 1.31-1.95 1.35-.5.04-.98.22-3.3-.69-2.79-1.1-4.55-3.96-4.69-4.15-.13-.19-1.11-1.48-1.11-2.83s.71-2 .96-2.28c.25-.27.54-.34.72-.34.18 0 .36 0 .52.01.17.01.39-.06.61.47.24.56.79 1.94.86 2.08.07.14.12.3.02.49-.1.19-.15.3-.29.47-.14.16-.3.36-.43.49-.14.14-.29.29-.13.57.17.27.74 1.22 1.58 1.97 1.09.97 2 1.27 2.28 1.41.28.14.44.12.61-.07.16-.19.7-.82.89-1.1.19-.28.37-.23.62-.14.25.09 1.6.76 1.87.9.28.13.46.2.53.31.07.11.07.65-.17 1.33" />
            </svg>
            WhatsApp
          </a>
        </nav>
      </div>

      {arriba && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="vidrio fixed right-3 top-3 z-[80] grid h-10 w-10 place-items-center rounded-full text-tinta shadow-celda md:right-6 md:top-6"
          aria-label="Volver arriba"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
    </>
  );
}
