"use client";

import { useEffect, useRef, useState } from "react";

const GASTOS = [
  { c: "Cuota de hipoteca", m: 612 },
  { c: "Comunidad", m: 74 },
  { c: "IBI prorrateado", m: 51 },
  { c: "Suministros mínimos", m: 38 },
  { c: "Seguro de hogar", m: 22 }
];

export default function Espera() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [meses, setMeses] = useState(0);
  const total = GASTOS.reduce((a, g) => a + g.m, 0);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;
    const obs = new IntersectionObserver(
      (e) => {
        if (!e[0].isIntersecting) return;
        let n = 0;
        const id = window.setInterval(() => {
          n += 1;
          setMeses(n);
          if (n >= 7) window.clearInterval(id);
        }, 260);
      },
      { threshold: 0.35 }
    );
    obs.observe(nodo);
    return () => obs.disconnect();
  }, []);

  const peso = 300 + meses * 85;

  return (
    <section className="sangra relative overflow-hidden bg-tinta px-4 py-16 text-white md:px-8 md:py-24">
      <div className="absolute inset-0 opacity-25">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=2200&q=80"
          alt="BRIEF: foto horizontal a sangre completa de ancho total — vivienda vacía con cartel de se vende en la ventana al atardecer, plano general frontal desde la calle, luz azulada de anochecer con una sola ventana encendida, tonos azul noche y ámbar, sensación de espera"
          className="h-full w-full object-cover"
        />
      </div>

      <div ref={ref} className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="text-[13px] uppercase tracking-[0.16em] text-salvia">Piso vacío en Ruzafa, 90 m²</p>
            <p
              className="num mt-4 leading-[0.82] tracking-[-0.055em] transition-all duration-500"
              style={{ fontSize: "clamp(64px, 15vw, 200px)", fontWeight: peso }}
            >
              {(total * meses).toLocaleString("es-ES")} €
            </p>
            <p className="mt-3 max-w-[40ch] font-serif text-[17px] leading-snug text-white/70 md:text-[21px]">
              Es lo que cuesta tener la vivienda parada {meses} {meses === 1 ? "mes" : "meses"} mientras se
              decide el precio. No incluye lo que se pierde en la negociación final.
            </p>
          </div>

          <ul className="space-y-2">
            {GASTOS.map((g) => (
              <li key={g.c} className="flex items-baseline justify-between gap-4 border-b border-white/12 pb-2">
                <span className="text-[14px] text-white/70">{g.c}</span>
                <span className="num text-[16px] font-semibold">{g.m} €/mes</span>
              </li>
            ))}
            <li className="flex items-baseline justify-between gap-4 pt-2">
              <span className="text-[14px] font-medium">Total mensual</span>
              <span className="num text-[22px] font-semibold text-salvia">{total} €</span>
            </li>
          </ul>
        </div>

        <a
          href="#valorar"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-[14px] font-semibold text-tinta transition-colors hover:bg-salvia"
        >
          Prefiero saber el precio bueno ya
          <span className="grid h-9 w-9 place-items-center rounded-full bg-tinta text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
