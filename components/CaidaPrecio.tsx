"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const MESES = ["Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep"];
const BAJADAS = [
  { mes: "Marzo", txt: "Sale a 398.000 € porque «ya bajaremos si hace falta». 9 visitas el primer fin de semana." },
  { mes: "Mayo", txt: "Primera rebaja a 379.000 €. El anuncio ya tiene 68 días y el portal lo entierra." },
  { mes: "Julio", txt: "Segunda rebaja a 359.000 €. Los compradores ven el histórico y esperan la tercera." },
  { mes: "Septiembre", txt: "Se firma en 341.000 €. Seis meses de hipoteca, IBI y luz pagados por el camino." }
];

export default function CaidaPrecio() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInView(ref, { once: true, margin: "-20% 0px" });

  return (
    <section className="sangra bg-tinta px-4 py-16 text-white md:px-8 md:py-24">
      <div ref={ref} className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <h2 className="max-w-[15ch] text-[9vw] font-semibold leading-[0.98] tracking-[-0.045em] md:text-[3.8vw]">
              Salir caro no es empezar arriba. Es acabar abajo.
            </h2>
            <p className="mt-5 max-w-[46ch] font-serif text-[16px] leading-snug text-white/65 md:text-[19px]">
              Este es un piso real de Benimaclet que no llevamos nosotros. Lo seguimos durante siete meses
              porque el vendedor nos pidió una segunda opinión en septiembre, cuando ya no servía de nada.
            </p>

            <div className="mt-8 space-y-4">
              {BAJADAS.map((b, i) => (
                <motion.div
                  key={b.mes}
                  initial={{ opacity: 0, x: -18 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.18, duration: 0.5 }}
                  className="flex gap-4 border-l border-white/20 pl-4"
                >
                  <span className="w-[10ch] shrink-0 text-[13px] font-medium text-salvia">{b.mes}</span>
                  <p className="text-[14px] leading-snug text-white/75 md:text-[15px]">{b.txt}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-bento-lg border border-white/12 bg-white/[0.04] p-5 md:p-8">
            <div className="flex items-baseline justify-between">
              <p className="text-[13px] uppercase tracking-[0.14em] text-white/50">Precio publicado</p>
              <p className="num text-[13px] text-white/50">Benimaclet · 88 m²</p>
            </div>

            <svg viewBox="0 0 320 170" className="mt-5 w-full" aria-hidden>
              <defs>
                <linearGradient id="bajo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8E9B7C" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#8E9B7C" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3].map((g) => (
                <line key={g} x1="0" y1={20 + g * 40} x2="320" y2={20 + g * 40} stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
              ))}
              <motion.path
                d="M8 24 L52 24 L96 30 L140 62 L184 68 L228 104 L272 112 L312 138"
                fill="none"
                stroke="#8E9B7C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={visible ? { pathLength: 1 } : {}}
                transition={{ duration: 2.1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
              />
              <motion.path
                d="M8 24 L52 24 L96 30 L140 62 L184 68 L228 104 L272 112 L312 138 L312 170 L8 170 Z"
                fill="url(#bajo)"
                initial={{ opacity: 0 }}
                animate={visible ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 1.6 }}
              />
              {MESES.map((m, i) => (
                <text key={m} x={8 + i * 43.5} y="166" fill="rgba(255,255,255,0.4)" fontSize="9">
                  {m}
                </text>
              ))}
            </svg>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/12 pt-5">
              <div>
                <p className="num text-[24px] font-semibold md:text-[30px]">398.000 €</p>
                <p className="text-[12px] text-white/50">salida en marzo</p>
              </div>
              <div>
                <p className="num text-[24px] font-semibold text-salvia md:text-[30px]">341.000 €</p>
                <p className="text-[12px] text-white/50">firma en septiembre</p>
              </div>
              <div>
                <p className="num text-[24px] font-semibold md:text-[30px]">−57.000 €</p>
                <p className="text-[12px] text-white/50">y siete meses</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
