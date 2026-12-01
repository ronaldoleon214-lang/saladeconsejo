import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ApplicationModal } from './components/ApplicationModal';
import { CorporatePresence } from './components/CorporatePresence';
import { Navbar } from './components/Navbar';
import {
  CONCEPT_PILLARS,
  DELIVERABLES,
  FACILITATORS,
  FIT_FOR_YOU,
  HOW_IT_WORKS,
  METHOD_PILLARS,
  NOT_FOR_YOU,
  PAYMENT_INFO,
} from './data/content';

const PILLAR_ICONS = [Bot, TrendingUp, Sparkles, Megaphone, Layers, Briefcase];

const HERO_SLIDES = [
  {
    src: '/images/eventos/bbva-aliadas/05.jpg',
    alt: 'Carolina Dorantes en conferencia Aliadas BBVA',
    speaker: 'Carolina Dorantes',
    topic: 'Marketing estratégico & marca que vende',
    event: 'Aliadas BBVA',
    position: 'object-[center_20%]',
  },
  {
    src: '/images/eventos/odontosur/02.png',
    alt: 'Lino Romero impartiendo sesión de Marketing Digital y Marca Personal',
    speaker: 'Lino Romero',
    topic: 'IA aplicada, pauta digital & ventas',
    event: 'Capacitación Ejecutiva',
    position: 'object-[center_20%]',
  },
  {
    src: '/images/eventos/bbva-aliadas/04.jpg',
    alt: 'Carolina Dorantes en escenario Aliadas BBVA Puebla',
    speaker: 'Carolina Dorantes',
    topic: 'Que te conozcan, que te compren, que vuelvan',
    event: 'Aliadas BBVA Puebla',
    position: 'object-[center_35%]',
  },
  {
    src: '/images/eventos/coparmex-mexicali/02.jpg',
    alt: 'Lino Romero en ELEVA MXL 2026 Coparmex Mexicali',
    speaker: 'Lino Romero',
    topic: 'El futuro del trabajo e IA para empresas',
    event: 'ELEVA MXL · Coparmex',
    position: 'object-[center_18%]',
  },
  {
    src: '/images/eventos/mujeres-al-centro/01.jpg',
    alt: 'Carolina Dorantes y Lino Romero en taller de Inteligencia Artificial',
    speaker: 'Caro & Lino',
    topic: 'Sesión conjunta de IA aplicada y ventas',
    event: 'Taller Intensivo · Tabasco',
    position: 'object-[center_45%]',
  },
];

export function App() {
  const [applyOpen, setApplyOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="min-h-screen bg-[#F5F7F9] text-[#0B111E]">
      <Navbar />

      {/* DARK EDITORIAL HERO WITH VISIBLE REAL-EVENT BACKGROUND */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#0B111E]">
        <img
          src="/images/eventos/academia/01.jpg"
          alt="Taller presencial de Inteligencia Artificial por Ideas Disruptivas"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B111E]/95 via-[#0B111E]/70 to-[#0B111E]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B111E]/85 via-transparent to-[#0B111E]/40"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="text-center lg:col-span-7 lg:text-left">
            <h1 className="font-display text-3xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[3.4rem]">
              Convierte a tu equipo en una máquina de ventas{' '}
              <span className="text-[#00FFBE]">con IA, marketing y pauta.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg lg:mx-0">
              En sesiones presenciales de <strong className="text-white">4 horas</strong>,
              empresarios y equipos comerciales aprenden qué implementar —sin teoría de
              relleno— para atraer prospectos calificados, automatizar su seguimiento con IA y
              cerrar más ventas.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:gap-3.5 lg:justify-start">
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#00E5A3] px-7 py-3.5 text-sm font-bold text-[#0B111E] shadow-[0_10px_28px_rgba(0,229,163,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#00FFBE]"
              >
                Solicitar lugar o cotizar
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#trayectoria"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                Ver eventos realizados
              </a>
            </div>
          </div>

          <div
            className="lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-[#121A2B] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden sm:aspect-[4/4.2]">
                {HERO_SLIDES.map((slide, index) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                      slide.position
                    } ${
                      index === activeSlide
                        ? 'scale-100 opacity-100'
                        : 'pointer-events-none scale-105 opacity-0'
                    }`}
                  />
                ))}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B111E] via-[#0B111E]/25 to-transparent"
                />

                {/* Controles prev / next */}
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Foto anterior"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B111E]/60 text-white backdrop-blur-md transition hover:bg-[#0B111E]/85"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Siguiente foto"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B111E]/60 text-white backdrop-blur-md transition hover:bg-[#0B111E]/85"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Pie editorial de la foto activa */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="rounded-2xl border border-white/15 bg-[#0B111E]/75 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#00FFBE]">
                        {currentSlide.speaker}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                        {currentSlide.event}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-white">{currentSlide.topic}</p>

                    <div className="mt-3 flex items-center gap-1.5">
                      {HERO_SLIDES.map((slide, index) => (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setActiveSlide(index)}
                          aria-label={`Ver ${slide.speaker} — ${slide.event}`}
                          className={`h-1.5 rounded-full transition-all ${
                            index === activeSlide
                              ? 'w-6 bg-[#00FFBE]'
                              : 'w-2 bg-white/30 hover:bg-white/55'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA de conversión intermedio */}
          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#0B111E] px-7 py-6 text-center text-white sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">
                ¿Quieres apartar lugar o llevar Sala de Consejo a tu empresa?
              </p>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Cotiza una sesión privada de 4 horas o reserva para la próxima edición abierta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00E5A3] px-6 py-3 text-xs font-bold text-[#0B111E] shadow-[0_6px_20px_rgba(0,229,163,0.3)] transition-all hover:bg-[#00FFBE]"
            >
              Cotizar o apartar lugar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* TRUST STRIP CON LOGOS REALES & DISTINTIVOS */}
      <div className="border-b border-slate-200/80 bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 md:flex-row">
          <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Sesiones realizadas con
          </span>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <a
              href="#trayectoria"
              className="flex items-center gap-2 opacity-80 grayscale transition-all hover:opacity-100 hover:grayscale-0"
              title="BBVA Aliadas"
            >
              <img
                src="/images/logos/bbva.png"
                alt="BBVA Aliadas"
                className="h-6 w-auto object-contain"
              />
              <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                Aliadas
              </span>
            </a>

            <a
              href="#trayectoria"
              className="flex items-center gap-2 opacity-80 grayscale transition-all hover:opacity-100 hover:grayscale-0"
              title="Coparmex Mexicali"
            >
              <img
                src="/images/logos/coparmex.png"
                alt="Coparmex Mexicali"
                className="h-7 w-auto object-contain"
              />
              <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                Mexicali
              </span>
            </a>

            <a
              href="#trayectoria"
              className="flex items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
              title="Constructora Pomoca"
            >
              <img
                src="/images/logos/pomoca.svg"
                alt="Constructora Pomoca"
                className="h-7 w-auto object-contain"
              />
            </a>

            <a
              href="#trayectoria"
              className="group flex items-center gap-2 text-slate-700 transition-colors hover:text-[#0B111E]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#059669]/15 font-display text-xs font-extrabold text-[#059669]">
                OD
              </span>
              <span className="font-display text-sm font-bold tracking-tight">
                Odontosur
              </span>
            </a>

            <a
              href="#trayectoria"
              className="flex items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
              title="Colegio Greenville"
            >
              <img
                src="/images/logos/greenville.png"
                alt="Colegio Greenville"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-sm font-bold tracking-tight text-slate-700">
                Colegio Greenville
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* EL FORMATO */}
      <section id="concepto" className="py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-md ring-1 ring-slate-200/80">
                <img
                  src="/images/eventos/bbva-aliadas/01.png"
                  alt="Conferencia Sala de Consejo en vivo"
                  className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                El Formato
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#0B111E] sm:text-5xl">
                ¿Qué es Sala de Consejo?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                No es una junta ni teoría aburrida: es nuestra conferencia y taller intensivo de
                4 horas donde se abordan temas clave como IA aplicada, ventas con IA, marketing y
                pauta digital.
              </p>

              <div className="mt-7 space-y-5">
                {CONCEPT_PILLARS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex gap-4 border-b border-slate-200 pb-5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-display text-2xl font-extrabold text-[#059669]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B111E]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selectividad */}
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00E5A3]/20 text-[#059669]">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B111E]">
                  Es para ti si…
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {FIT_FOR_YOU.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-100 p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                  <X className="h-4 w-4" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B111E]">
                  No es para ti si…
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {NOT_FOR_YOU.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-600">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA de conversión intermedio */}
          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#0B111E] px-7 py-6 text-center text-white sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">
                ¿Quieres apartar lugar o llevar Sala de Consejo a tu empresa?
              </p>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Cotiza una sesión privada de 4 horas o reserva para la próxima edición abierta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00E5A3] px-6 py-3 text-xs font-bold text-[#0B111E] shadow-[0_6px_20px_rgba(0,229,163,0.3)] transition-all hover:bg-[#00FFBE]"
            >
              Cotizar o apartar lugar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* PRESENCIA CORPORATIVA Y EDICIONES (5 ORGANIZACIONES) */}
      <CorporatePresence />

      {/* CÓMO SE VIVE & TEMARIO BENTO */}
      <section
        id="metodo"
        className="border-t border-slate-200/80 bg-[#F5F7F9] py-8 sm:py-10"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                Cómo se vive la sesión
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#0B111E] sm:text-5xl">
                4 horas diseñadas para salir aplicando.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Según la edición o las necesidades de tu equipo, trabajamos con casos reales
                para que salgas aplicando desde el día siguiente.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200/80">
                <img
                  src="/images/sala-de-consejo-real.jpg"
                  alt="Sesión presencial de Sala de Consejo"
                  className="aspect-[16/10] w-full rounded-xl object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 transition-all hover:ring-[#00D492]/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00E5A3]/20 font-display text-sm font-bold text-[#047857]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B111E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BENTO DE TEMAS */}
          <div className="mt-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                  Temas &amp; Enfoques
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#0B111E] sm:text-4xl">
                  Temas que hemos abordado y se pueden abordar
                </h2>
              </div>
              <p className="text-xs font-medium text-slate-600">
                Cada sesión se adapta según lo que tu empresa o evento necesite
              </p>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {METHOD_PILLARS.slice(0, 2).map((pillar, index) => {
                const Icon = PILLAR_ICONS[index] ?? Target;
                return (
                  <div
                    key={pillar.title}
                    className="relative overflow-hidden rounded-3xl bg-[#0B111E] p-7 text-white shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00FFBE] text-[#0B111E]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-3xl font-extrabold text-white/15">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {METHOD_PILLARS.slice(2).map((pillar, idx) => {
                const index = idx + 2;
                const Icon = PILLAR_ICONS[index] ?? Target;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80 transition-all hover:ring-[#00D492]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00E5A3]/20 text-[#059669]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-display text-sm font-bold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0B111E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Entregables Reales */}
          <div className="mt-8 rounded-3xl bg-[#ECF3F1] p-7 sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-emerald-900/10 pb-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                  Entregables Reales
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B111E] sm:text-3xl">
                  Lo que te llevas de las 4 horas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#0B111E] px-5 py-2.5 text-xs font-bold text-[#00FFBE] transition-colors hover:bg-[#059669] hover:text-white md:self-auto"
              >
                Quiero esto para mi equipo
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERABLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669]">
                    {item.tag}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-[#0B111E]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA de conversión intermedio */}
          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#0B111E] px-7 py-6 text-center text-white sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">
                ¿Quieres apartar lugar o llevar Sala de Consejo a tu empresa?
              </p>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Cotiza una sesión privada de 4 horas o reserva para la próxima edición abierta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00E5A3] px-6 py-3 text-xs font-bold text-[#0B111E] shadow-[0_6px_20px_rgba(0,229,163,0.3)] transition-all hover:bg-[#00FFBE]"
            >
              Cotizar o apartar lugar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* FACILITADORES */}
      <section
        id="facilitadores"
        className="border-t border-slate-200/80 bg-white py-8 sm:py-10"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                Speakers & Facilitadores
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0B111E] sm:text-4xl">
                Quién imparte la sesión
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#00E5A3] px-5 py-2.5 text-xs font-bold text-[#0B111E] shadow-sm transition-all hover:bg-[#00FFBE] md:self-auto"
            >
              Agendar conferencia o capacitación
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {FACILITATORS.map((person) => (
              <div
                key={person.name}
                className="flex flex-col overflow-hidden rounded-3xl bg-[#F5F7F9] ring-1 ring-slate-200/80 sm:flex-row"
              >
                <div className="aspect-[4/5] w-full shrink-0 overflow-hidden bg-slate-200 sm:w-48">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#059669]">
                    {person.role}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0B111E]">
                    {person.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVERSIÓN & PAYPAL */}
      <section
        id="inversion"
        className="border-t border-slate-200/80 bg-[#ECF3F1] py-8 sm:py-10"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Solicitud / Próxima Edición */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0B111E] p-8 text-white shadow-lg lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#00FFBE]">
                  <Clock className="h-4 w-4" />
                  Sesión de 4 Horas · Abierta o Privada
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                  Lleva IA, marketing, ventas y pauta a tu empresa
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Regístrate para la próxima edición presencial o cotiza la conferencia y
                  capacitación privada para tu organización (como Constructora Pomoca,
                  Odontosur, Colegio Greenville, Coparmex Mexicali y BBVA Aliadas).
                </p>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setApplyOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#00E5A3] px-7 py-3.5 text-sm font-bold text-[#0B111E] shadow-[0_8px_24px_rgba(0,229,163,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#00FFBE]"
                >
                  Solicitar lugar o cotizar
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Apartado directo (solo PayPal) */}
            <div className="flex flex-col justify-between rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/80 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#059669]">
                  Apartado Directo
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0B111E]">
                  Reserva tu lugar en línea
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Asegura tu acceso a la siguiente sesión de 4 horas con tarjeta o cuenta
                  PayPal.
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={PAYMENT_INFO.paypalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between rounded-full bg-[#0B111E] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#00E5A3] hover:text-[#0B111E]"
                >
                  <span>Pagar ahora con PayPal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-[#059669]" />
                  <span>Pago seguro · Confirmación inmediata</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA de conversión intermedio */}
          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#0B111E] px-7 py-6 text-center text-white sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">
                ¿Quieres apartar lugar o llevar Sala de Consejo a tu empresa?
              </p>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Cotiza una sesión privada de 4 horas o reserva para la próxima edición abierta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00E5A3] px-6 py-3 text-xs font-bold text-[#0B111E] shadow-[0_6px_20px_rgba(0,229,163,0.3)] transition-all hover:bg-[#00FFBE]"
            >
              Cotizar o apartar lugar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <img
              src="/images/ideas-wordmark.png"
              alt="Ideas Disruptivas"
              className="h-8 w-auto object-contain"
            />
            <span className="text-slate-300">|</span>
            <div>
              <p className="font-display text-sm font-bold text-[#0B111E]">
                Sala de Consejo · Conferencia & Capacitación (4 Horas)
              </p>
              <p className="text-xs text-slate-600">Carolina Dorantes & Lino Romero</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Ideas Disruptivas
          </p>
        </div>
      </footer>

      <ApplicationModal open={applyOpen} onClose={() => setApplyOpen(false)} />

      {/* CTA FLOTANTE */}
      <button
        type="button"
        onClick={() => setApplyOpen(true)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#00E5A3] px-5 py-3 text-xs font-bold text-[#0B111E] shadow-[0_10px_30px_rgba(0,229,163,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#00FFBE]"
      >
        <span>Cotizar / Apartar lugar</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export default App;
