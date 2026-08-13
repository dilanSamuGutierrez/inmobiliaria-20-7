"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PISOS } from "@/lib/data";

const FILTROS = [
  { id: "todo", t: "Las 6" },
  { id: "Ruzafa", t: "Ruzafa" },
  { id: "Cabanyal", t: "Cabanyal" },
  { id: "El Carmen", t: "El Carmen" },
  { id: "Benimaclet", t: "Benimaclet" }
];

function Ficha({ p }: { p: (typeof PISOS)[number] }) {
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }, duration: 0.35 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="celda group overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt={p.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.img2}
          alt={p.alt2}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${hover ? "opacity-100" : "opacity-0"}`}
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-tinta">
          {p.estado}
        </span>
        {p.dias < 20 && (
          <span className="absolute right-3 top-3 rounded-full bg-salvia px-3 py-1 text-[11px] font-semibold text-tinta">
            Nuevo · {p.dias} días
          </span>
        )}
      </div>

      <div className="p-4 md:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-acero">{p.barrio}</p>
          <p className="num text-[12px] text-niebla">{p.ref}</p>
        </div>
        <h3 className="mt-2 text-[18px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[20px]">{p.titulo}</h3>
        <div className="num mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-niebla">
          <span>{p.m2} m²</span>
          <span>{p.hab} hab.</span>
          <span>{p.banos} baños</span>
          <span>{Math.round(p.precio / p.m2).toLocaleString("es-ES")} €/m²</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-tinta/10 pt-4">
          <p className="num text-[24px] font-semibold tracking-[-0.03em]">{p.precio.toLocaleString("es-ES")} €</p>
          <button className="rounded-full bg-lienzo px-4 py-2 text-[12px] font-semibold transition-colors hover:bg-tinta hover:text-white">
            Pedir la visita
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Propiedades() {
  const [filtro, setFiltro] = useState("todo");
  const lista = useMemo(() => (filtro === "todo" ? PISOS : PISOS.filter((p) => p.barrio === filtro)), [filtro]);

  return (
    <section id="pisos" className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[16ch] text-[8.4vw] font-semibold leading-[1] tracking-[-0.045em] md:text-[3.6vw]">
            Lo que tenemos ahora mismo en venta
          </h2>
          <p className="num text-[13px] text-niebla">Actualizado el 20 de julio · {lista.length} inmuebles</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {FILTROS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFiltro(f.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                filtro === f.id ? "bg-tinta text-white" : "bg-white text-tinta/70 hover:bg-tinta/8 border border-tinta/8"
              }`}
            >
              {f.t}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {lista.map((p) => (
              <Ficha key={p.ref} p={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {lista.length === 0 && (
          <p className="celda mt-4 p-8 text-center font-serif text-[16px] italic text-niebla">
            Ahora mismo no tenemos nada en ese barrio. Escríbenos y te avisamos el día que entre.
          </p>
        )}
      </div>
    </section>
  );
}
