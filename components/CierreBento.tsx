"use client";

import { AGENCIA } from "@/lib/data";

export default function CierreBento() {
  return (
    <footer className="px-4 pb-24 pt-4 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <div className="celda relative overflow-hidden p-6 md:col-span-2 md:row-span-2 md:p-8">
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
                alt="BRIEF: foto horizontal a sangre dentro de la celda — salón de finca modernista al atardecer con balcón abierto, plano general, luz cálida horizontal, tonos crema, terracota y azul de la hora azul, cortina moviéndose"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/60 to-tinta/20" />
            </div>
            <div className="relative flex h-full min-h-[320px] flex-col justify-end text-white">
              <p className="max-w-[16ch] text-[9vw] font-semibold leading-[0.98] tracking-[-0.05em] md:text-[3.4vw]">
                Ven un martes por la mañana y trae la escritura
              </p>
              <p className="mt-3 max-w-[42ch] font-serif text-[16px] leading-snug text-white/75">
                Café de la máquina, cuarenta minutos y sales sabiendo qué vale tu casa y cuánto tardará.
                Sin firmar nada ese día.
              </p>
              <a
                href="#valorar"
                className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-[14px] font-semibold text-tinta transition-colors hover:bg-salvia"
              >
                Reservar los cuarenta minutos
                <span className="grid h-9 w-9 place-items-center rounded-full bg-tinta text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div className="celda p-6">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-acero">Dónde estamos</p>
            <p className="mt-3 text-[17px] font-medium leading-snug">
              {AGENCIA.calle}
              <br />
              {AGENCIA.cp} {AGENCIA.ciudad}
            </p>
            <a
              href="https://maps.google.com/?q=Carrer+de+Cadis+41+Valencia"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-[13px] font-semibold text-acero underline underline-offset-4"
            >
              Abrir en el mapa
            </a>
          </div>

          <div className="celda p-6">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-acero">Horario</p>
            <p className="num mt-3 text-[15px] leading-relaxed text-tinta/80">
              Lunes a viernes 9:30 – 14:00
              <br />
              Martes y jueves 16:30 – 19:30
              <br />
              <span className="text-niebla">Sábados solo visitas concertadas</span>
            </p>
          </div>

          <div className="celda relative overflow-hidden md:col-span-2">
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=80"
                alt="BRIEF: foto horizontal a sangre dentro de la celda — vista cenital de tejados y patios del ensanche de València, dron bajo, luz de mediodía, tonos teja, ocre y verde"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-white/72" />
            </div>
            <div className="relative flex h-full min-h-[160px] flex-col justify-between p-6">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-acero">Equipo</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-tinta/85">
                <span>Núria Alcañiz · socia</span>
                <span>Marta Piquer · fotografía</span>
                <span>Toni Sanchis · valoraciones</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[12px] text-niebla">
          <span>
            © {new Date().getFullYear()} {AGENCIA.nombre} · API 2.847 · Prototipo DILNIC STUDIO
          </span>
          <span>Aviso legal · Privacidad · Cookies · Nota informativa</span>
        </div>
      </div>
    </footer>
  );
}
