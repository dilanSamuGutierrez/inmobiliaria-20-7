"use client";

import { useState } from "react";
import { PASOS } from "@/lib/data";

export default function Proceso() {
  const [abierto, setAbierto] = useState(0);

  return (
    <section id="obra" className="sangra bg-lienzo px-0 py-16 md:py-24">
      <div className="mx-auto mb-8 max-w-[1400px] px-4 md:px-8">
        <p className="mb-3 inline-block rounded-full bg-salvia/25 px-3 py-1 text-[12px] font-medium text-tinta">
          Carrer de Cadis 41, Ruzafa
        </p>
        <h2 className="max-w-[20ch] text-[8.4vw] font-semibold leading-[1] tracking-[-0.045em] md:text-[3.6vw]">
          Cinco pasos, cuarenta y un días de media
        </h2>
      </div>

      <div className="flex h-auto w-full flex-col gap-2 px-4 md:h-[64svh] md:flex-row md:px-8">
        {PASOS.map((p, i) => {
          const activo = abierto === i;
          return (
            <button
              key={p.n}
              onMouseEnter={() => setAbierto(i)}
              onFocus={() => setAbierto(i)}
              onClick={() => setAbierto(i)}
              aria-expanded={activo}
              className={`group relative overflow-hidden rounded-bento-lg text-left transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activo ? "h-[46svh] md:h-full md:flex-[3.4]" : "h-[13svh] md:h-full md:flex-[0.85]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.alt} className="absolute inset-0 h-full w-full object-cover" />
              <div
                className={`absolute inset-0 transition-colors duration-500 ${
                  activo ? "bg-gradient-to-t from-tinta/92 via-tinta/45 to-tinta/10" : "bg-tinta/70"
                }`}
              />
              <div className="relative flex h-full flex-col justify-between p-4 md:p-6">
                <span className="font-serif text-[15px] italic text-white/70">{p.n}</span>
                <div>
                  <h3
                    className={`font-semibold leading-[1.05] tracking-[-0.03em] text-white transition-all duration-500 ${
                      activo ? "text-[22px] md:text-[30px]" : "text-[17px] md:text-[19px] md:[writing-mode:vertical-rl] md:rotate-180"
                    }`}
                  >
                    {p.t}
                  </h3>
                  <p
                    className={`mt-3 max-w-[44ch] font-serif text-[14px] leading-snug text-white/80 transition-all duration-500 md:text-[16px] ${
                      activo ? "opacity-100" : "hidden opacity-0"
                    }`}
                  >
                    {p.d}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
