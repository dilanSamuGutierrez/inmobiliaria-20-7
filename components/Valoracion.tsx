"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const BARRIOS = [
  { n: "Ruzafa", pm: 3640 },
  { n: "El Carmen", pm: 3410 },
  { n: "Cabanyal", pm: 3180 },
  { n: "Benimaclet", pm: 2590 },
  { n: "Extramurs", pm: 2870 }
];
const ESTADOS = [
  { n: "Reformado", k: 1.12 },
  { n: "Buen estado", k: 1 },
  { n: "A reformar", k: 0.83 }
];

export default function Valoracion() {
  const [barrio, setBarrio] = useState(0);
  const [m2, setM2] = useState(90);
  const [estado, setEstado] = useState(1);
  const [ascensor, setAscensor] = useState(true);
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  const horquilla = useMemo(() => {
    const base = BARRIOS[barrio].pm * m2 * ESTADOS[estado].k * (ascensor ? 1 : 0.94);
    return { bajo: Math.round((base * 0.955) / 1000) * 1000, alto: Math.round((base * 1.045) / 1000) * 1000 };
  }, [barrio, m2, estado, ascensor]);

  return (
    <section id="valorar" className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="celda p-5 md:p-8">
          <h2 className="max-w-[18ch] text-[7.6vw] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[3.1vw]">
            Cuatro datos y te devolvemos una horquilla, no un número redondo
          </h2>
          <p className="mt-3 max-w-[52ch] font-serif text-[15px] leading-snug text-niebla md:text-[17px]">
            Es una estimación con precios de cierre de notaría, no con anuncios de portal. Para el informe
            completo hay que subir a verlo: nunca hemos acertado del todo desde el ordenador.
          </p>

          <div className="mt-8 space-y-7">
            <div>
              <p className="mb-2 text-[13px] font-medium text-tinta">Barrio</p>
              <div className="flex flex-wrap gap-2">
                {BARRIOS.map((b, i) => (
                  <button
                    key={b.n}
                    onClick={() => setBarrio(i)}
                    className={`rounded-full px-4 py-2 text-[13px] transition-colors ${
                      barrio === i ? "bg-acero text-white" : "bg-lienzo text-tinta/70 hover:bg-tinta/10"
                    }`}
                  >
                    {b.n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <p className="text-[13px] font-medium text-tinta">Superficie construida</p>
                <p className="num text-[15px] font-semibold">{m2} m²</p>
              </div>
              <input
                type="range"
                min={35}
                max={220}
                step={1}
                value={m2}
                onChange={(e) => setM2(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-tinta/12 accent-acero"
                aria-label="Metros cuadrados"
              />
            </div>

            <div>
              <p className="mb-2 text-[13px] font-medium text-tinta">Estado</p>
              <div className="flex flex-wrap gap-2">
                {ESTADOS.map((e, i) => (
                  <button
                    key={e.n}
                    onClick={() => setEstado(i)}
                    className={`rounded-full px-4 py-2 text-[13px] transition-colors ${
                      estado === i ? "bg-acero text-white" : "bg-lienzo text-tinta/70 hover:bg-tinta/10"
                    }`}
                  >
                    {e.n}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3">
              <span
                className={`relative h-6 w-11 rounded-full transition-colors ${ascensor ? "bg-salvia" : "bg-tinta/15"}`}
                onClick={() => setAscensor((v) => !v)}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow ${ascensor ? "left-[22px]" : "left-0.5"}`}
                />
              </span>
              <span className="text-[14px] text-tinta/80">La finca tiene ascensor</span>
            </label>
          </div>
        </div>

        <div className="grid content-start gap-4">
          <div className="celda relative overflow-hidden p-5 md:p-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-acero">Informe VT · borrador</p>
            <p className="num mt-4 text-[30px] font-semibold leading-none tracking-[-0.045em] md:text-[38px]">
              {horquilla.bajo.toLocaleString("es-ES")} €
            </p>
            <p className="my-1 text-[13px] text-niebla">a</p>
            <p className="num text-[30px] font-semibold leading-none tracking-[-0.045em] md:text-[38px]">
              {horquilla.alto.toLocaleString("es-ES")} €
            </p>
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-lienzo">
              <motion.div
                className="h-full rounded-full bg-acero"
                animate={{ width: `${Math.min(100, (horquilla.alto / 700000) * 100)}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
            <ul className="num mt-5 space-y-1.5 border-t border-tinta/10 pt-4 text-[13px] text-niebla">
              <li>Barrio: {BARRIOS[barrio].n} · {BARRIOS[barrio].pm.toLocaleString("es-ES")} €/m² medio</li>
              <li>Superficie: {m2} m² · Estado: {ESTADOS[estado].n}</li>
              <li>Ascensor: {ascensor ? "sí" : "no"} · Honorarios: 3,9 % + IVA</li>
              <li>Días estimados en mercado: {Math.round(26 + (estado === 2 ? 18 : 0) + (ascensor ? 0 : 9))}</li>
            </ul>
          </div>

          <div className="celda p-5 md:p-7">
            {enviado ? (
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">Anotado. Te llama Núria.</p>
                <p className="mt-2 font-serif text-[15px] italic leading-snug text-niebla">
                  Antes de las 19:00 de mañana tienes el informe en {email} y una llamada de dos minutos
                  para cuadrar la visita.
                </p>
              </div>
            ) : (
              <>
                <p className="text-[15px] font-medium">Mándame el informe con las ocho ventas comparables</p>
                <div className="mt-3 flex items-center gap-2 rounded-full border border-tinta/12 p-1.5">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="tu correo, sin listas de nada"
                    className="h-10 flex-1 bg-transparent px-3 text-[14px] outline-none"
                  />
                  <button
                    onClick={() => email.includes("@") && setEnviado(true)}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-tinta text-white transition-colors hover:bg-acero"
                    aria-label="Enviar"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
                <p className="mt-2 text-[12px] text-niebla">
                  Un correo, una vez. Si no vendes con nosotros no te volvemos a escribir.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
