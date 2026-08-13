"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DUDAS } from "@/lib/data";

const ROMANOS = ["I", "II", "III", "IV", "V", "VI"];

export default function Pliego() {
  const [sel, setSel] = useState(0);

  return (
    <section id="dudas" className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="mb-8 max-w-[18ch] text-[8.4vw] font-semibold leading-[1] tracking-[-0.045em] md:text-[3.6vw]">
          Lo que preguntan todos en la primera reunión
        </h2>

        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <ul className="celda divide-y divide-tinta/8 overflow-hidden">
            {DUDAS.map((d, i) => (
              <li key={d.q}>
                <button
                  onClick={() => setSel(i)}
                  className={`flex w-full items-baseline gap-4 px-5 py-4 text-left transition-colors md:px-6 md:py-5 ${
                    sel === i ? "bg-tinta text-white" : "hover:bg-lienzo"
                  }`}
                >
                  <span className={`font-serif text-[13px] italic ${sel === i ? "text-salvia" : "text-niebla"}`}>
                    {ROMANOS[i]}
                  </span>
                  <span className="text-[16px] font-medium leading-snug tracking-[-0.015em] md:text-[18px]">{d.q}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="lg:sticky lg:top-8 lg:h-fit">
            <div className="celda overflow-hidden p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sel}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-[13px] italic text-acero">{ROMANOS[sel]}</p>
                  <p className="mt-2 text-[22px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[28px]">
                    {DUDAS[sel].q}
                  </p>
                  <p className="mt-4 font-serif text-[16px] leading-[1.5] text-tinta/80 md:text-[18px]">
                    {DUDAS[sel].a}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-tinta/10 pt-5">
                <p className="text-[14px] text-niebla">¿Y si tu duda no está aquí?</p>
                <a
                  href="tel:+34963821470"
                  className="rounded-full bg-lienzo px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-tinta hover:text-white"
                >
                  963 82 14 70
                </a>
              </div>
            </div>

            <div className="celda mt-4 overflow-hidden">
              <div className="relative aspect-[16/7]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80"
                  alt="BRIEF: foto horizontal — despacho pequeño de agencia con mesa de reuniones y dos personas conversando, plano general lateral, luz natural de escaparate, tonos madera clara, blanco y verde salvia"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
