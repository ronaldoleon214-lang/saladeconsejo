import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Formato', href: '#concepto' },
  { label: 'Eventos', href: '#trayectoria' },
  { label: 'Enfoques', href: '#metodo' },
  { label: 'Speakers', href: '#facilitadores' },
  { label: 'Reservar', href: '#inversion' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F5F7F9]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#" className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          <img
            src="/images/ideas-wordmark.png"
            alt="Ideas Disruptivas"
            className="h-7 w-auto object-contain"
          />
          <span className="h-5 w-px bg-slate-300" aria-hidden="true" />
          <span className="font-display text-lg font-extrabold tracking-tight text-[#0B111E]">
            Sala de Consejo
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#0B111E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <a
            href="#inversion"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#00E5A3] px-5 py-2.5 text-xs font-bold text-[#0B111E] shadow-[0_6px_20px_rgba(0,229,163,0.28)] transition-all hover:bg-[#00FFBE]"
          >
            Solicitar lugar
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-full bg-slate-200/70 p-2.5 text-[#0B111E] lg:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-600 hover:text-[#0B111E]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#inversion"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#00E5A3] px-5 py-3 text-xs font-bold text-[#0B111E]"
            >
              Solicitar lugar
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
