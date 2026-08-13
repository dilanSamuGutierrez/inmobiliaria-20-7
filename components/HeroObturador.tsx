"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HOJAS = [
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    alt: "BRIEF: foto vertical a sangre — fachada valenciana con persianas verdes, plano frontal, luz de tarde cálida, tonos cal y verde"
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    alt: "BRIEF: foto vertical a sangre — salón con suelo hidráulico y balcón, plano general, luz natural intensa lateral, tonos crema y terracota"
  },
  {
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    alt: "BRIEF: foto vertical a sangre — ático con ventanal y terraza, plano general contraluz suave, tonos blanco y azul cielo"
  },
  {
    src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    alt: "BRIEF: foto vertical a sangre — comedor de piso familiar sin reformar, plano frontal, luz fría de mañana, tonos beige y madera"
  },
  {
    src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
    alt: "BRIEF: foto vertical a sangre — casa del Cabanyal con azulejo azul, plano frontal desde la acera, luz dura de mediodía, tonos azul y blanco"
  }
];

export default function HeroObturador() {
  const [hora, setHora] = useState("--:--");

  useEffect(() => {
    const tick = () =>
      setHora(
        new Intl.DateTimeFormat("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Madrid"
        }).format(new Date())
      );
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-tinta">
      <div className="absolute inset-0 grid grid-cols-5">
        {HOJAS.map((h, i) => (
          <motion.div
            key={h.src}
            className="relative h-full overflow-hidden"
            initial={{ y: 0 }}
            animate={{ y: i % 2 === 0 ? "-100%" : "100%" }}
            transition={{ delay: 1.35 + i * 0.075, duration: 1.05, ease: [0.85, 0, 0.15, 1] }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={h.src} alt={h.alt} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-tinta/25" />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9, duration: 0.6 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=80"
          alt="BRIEF: foto horizontal a sangre completa de ancho total — interior amplio de vivienda valenciana reformada con puerta corredera al patio, plano general con mucha profundidad, luz natural entrando desde el fondo, tonos crema, verde planta y negro mate, sensación de casa habitada"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/45 to-tinta/25" />
      </motion.div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between p-5 pb-24 pt-6 md:p-10 md:pb-28">
        <div className="flex items-start justify-between">
          <p className="text-[15px] font-semibold text-white md:text-[17px]">Vega Turia</p>
          <div className="vidrio hidden rounded-full px-4 py-2 text-[12px] font-medium text-tinta md:block">
            València · {hora} · 3 visitas concertadas hoy
          </div>
        </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.05, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[16ch] text-[10.5vw] font-semibold leading-[0.94] tracking-[-0.045em] text-white md:text-[5.6vw]"
          >
            Tu piso vale lo que se ha firmado en tu calle
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.25, duration: 0.7 }}
            className="mt-6 grid gap-3 md:grid-cols-[1fr_auto] md:items-end"
          >
            <p className="max-w-[52ch] font-serif text-[16px] leading-snug text-white/80 md:text-[19px]">
              Agencia de compraventa en Ruzafa, El Carmen, Benimaclet y Cabanyal. Sacamos al mercado con el
              precio que aguanta una tasación, no con el que suena bien en la primera reunión.
            </p>
            <a
              href="#valorar"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-[14px] font-semibold text-tinta transition-colors hover:bg-salvia"
            >
              Quiero saber cuánto vale
              <span className="grid h-9 w-9 place-items-center rounded-full bg-tinta text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.6 }}
            className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-bento border border-white/15 bg-white/10 md:grid-cols-4"
          >
            {[
              { k: "41 días", v: "media en mercado, 2025" },
              { k: "96,4 %", v: "del precio de salida" },
              { k: "225", v: "operaciones firmadas" },
              { k: "3,9 %", v: "de honorarios + IVA" }
            ].map((c) => (
              <div key={c.k} className="bg-tinta/55 px-4 py-4 backdrop-blur-sm">
                <p className="num text-[24px] font-semibold text-white md:text-[30px]">{c.k}</p>
                <p className="mt-0.5 text-[12px] text-white/60">{c.v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
