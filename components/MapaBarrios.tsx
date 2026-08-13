"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BARRIOS } from "@/lib/data";

export default function MapaBarrios() {
  const [activo, setActivo] = useState(0);
  const b = BARRIOS[activo];

  return (
    <section className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[18ch] text-[8vw] font-semibold leading-[1] tracking-[-0.04em] md:text-[3.4vw]">
            225 operaciones, todas dentro de estos cinco barrios
          </h2>
          <p className="max-w-[38ch] font-serif text-[15px] italic leading-snug text-niebla md:text-[17px]">
            Preferimos conocer cinco barrios de memoria que veinte de oídas.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="celda auto-sube relative overflow-hidden p-4 md:p-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-lienzo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1800&q=80"
                alt="BRIEF: foto horizontal — vista aérea cenital de manzanas del ensanche valenciano con patios interiores y azoteas, dron a 120 m, luz de media mañana, tonos teja, ocre y verde de arbolado"
                className="h-full w-full object-cover opacity-45 grayscale"
              />
              <svg viewBox="0 0 100 62" className="absolute inset-0 h-full w-full" aria-hidden>
                {BARRIOS.map((z, i) => (
                  <g key={z.nombre}>
                    <motion.circle
                      cx={z.x}
                      cy={z.y * 0.62}
                      r={activo === i ? 3.2 : 2}
                      fill={activo === i ? "#37536D" : "#8E9B7C"}
                      animate={{ r: activo === i ? 3.2 : 2 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    />
                    {activo === i && (
                      <motion.circle
                        cx={z.x}
                        cy={z.y * 0.62}
                        r={7}
                        fill="none"
                        stroke="#37536D"
                        strokeWidth="0.4"
                        initial={{ scale: 0.4, opacity: 0.9 }}
                        animate={{ scale: 1.25, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                        style={{ transformOrigin: `${z.x}px ${z.y * 0.62}px` }}
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {BARRIOS.map((z, i) => (
                <button
                  key={z.nombre}
                  onClick={() => setActivo(i)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    activo === i ? "bg-tinta text-white" : "bg-lienzo text-tinta/70 hover:bg-tinta/10"
                  }`}
                >
                  {z.nombre}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <motion.div key={b.nombre} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="celda p-6">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-acero">{b.nombre}</p>
              <p className="num mt-3 text-[64px] font-semibold leading-none tracking-[-0.05em] md:text-[80px]">{b.ops}</p>
              <p className="mt-1 text-[14px] text-niebla">viviendas vendidas desde 2011</p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-tinta/10 pt-4">
                <div>
                  <p className="num text-[22px] font-semibold">{b.precio}</p>
                  <p className="text-[12px] text-niebla">precio medio cerrado</p>
                </div>
                <div>
                  <p className="num text-[22px] font-semibold">{b.dias} días</p>
                  <p className="text-[12px] text-niebla">hasta firmar arras</p>
                </div>
              </div>
            </motion.div>

            <div className="celda flex items-center gap-4 p-5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=400&q=80"
                  alt="BRIEF: retrato cuadrado — agente inmobiliaria de unos cuarenta años en despacho, plano corto de hombros, luz de ventana suave por la izquierda, tonos neutros y verde salvia, expresión seria y cercana"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-serif text-[15px] italic leading-snug text-tinta/80">
                «Si tu calle no está en esa lista, te lo decimos y no te cogemos el encargo.»
                <span className="mt-1 block font-sans text-[12px] not-italic text-niebla">
                  Núria Alcañiz, socia fundadora
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
