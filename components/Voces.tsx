"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { VOCES } from "@/lib/data";

const ALTURAS = [22, 38, 14, 46, 30, 52, 18, 40, 26, 48, 16, 34, 44, 20, 36, 50, 24, 42, 12, 32];

function Nota({ v, i }: { v: (typeof VOCES)[number]; i: number }) {
  const [sonando, setSonando] = useState(false);

  return (
    <article className="celda auto-sube flex flex-col gap-4 p-5 md:p-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSonando((s) => !s)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tinta text-white transition-colors hover:bg-acero"
          aria-label={sonando ? "Pausar nota de voz" : "Escuchar nota de voz"}
        >
          {sonando ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" />
              <rect x="14" y="5" width="4" height="14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px]" fill="currentColor">
              <path d="M7 4l12 8-12 8z" />
            </svg>
          )}
        </button>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold">{v.nombre}</p>
          <p className="truncate text-[12px] text-niebla">{v.detalle}</p>
        </div>
        <span className="num ml-auto text-[12px] text-niebla">{v.dur}</span>
      </div>

      <div className="flex h-14 items-center gap-[3px]">
        {ALTURAS.map((h, k) => (
          <span
            key={k}
            className={`w-full origin-center rounded-full ${sonando ? "animate-onda" : ""} ${
              sonando ? "bg-acero" : "bg-tinta/15"
            }`}
            style={{ height: `${h}px`, animationDelay: `${(k % 7) * 0.09 + i * 0.05}s` }}
          />
        ))}
      </div>

      <motion.p
        initial={false}
        animate={{ opacity: sonando ? 1 : 0.62 }}
        className="font-serif text-[15px] italic leading-snug text-tinta/85 md:text-[16px]"
      >
        «{v.cita}»
      </motion.p>
    </article>
  );
}

export default function Voces() {
  return (
    <section className="sangra bg-white/60 px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[20ch] text-[8vw] font-semibold leading-[1] tracking-[-0.045em] md:text-[3.2vw]">
            Notas de voz que nos dejaron después de firmar
          </h2>
          <p className="max-w-[34ch] text-[14px] leading-snug text-niebla">
            Transcritas literalmente. Los audios originales están en el despacho por si alguien duda.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {VOCES.map((v, i) => (
            <Nota key={v.nombre} v={v} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
