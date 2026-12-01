import { CheckCircle2, Send, X } from 'lucide-react';
import { useState } from 'react';

interface ApplicationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ApplicationModal({ open, onClose }: ApplicationModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [format, setFormat] = useState('Asistencia a próxima edición (4 horas)');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-600 hover:text-[#0B111E]"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
              Sala de Consejo · Ideas Disruptivas
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-[#0B111E]">
              Solicita tu lugar o cotiza capacitación
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Aparta lugar para la próxima edición presencial de 4 horas o lleva esta
              conferencia-taller a tu empresa o evento.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Nombre completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F5F7F9] px-4 py-3 text-sm text-[#0B111E] placeholder:text-slate-400 focus:border-[#00D492] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Empresa u organización
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nombre de tu empresa"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F5F7F9] px-4 py-3 text-sm text-[#0B111E] placeholder:text-slate-400 focus:border-[#00D492] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Modalidad de interés
                  </label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F5F7F9] px-3.5 py-3 text-sm text-[#0B111E] focus:border-[#00D492] focus:outline-none"
                  >
                    <option>Asistencia a próxima edición (4 horas)</option>
                    <option>Capacitación privada para mi empresa</option>
                    <option>Conferencia para cámara / evento</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  WhatsApp de contacto
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 ..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F5F7F9] px-4 py-3 text-sm text-[#0B111E] placeholder:text-slate-400 focus:border-[#00D492] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  ¿Qué temas te interesan? (IA, ventas, marketing, pauta)
                </label>
                <textarea
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Cuéntanos brevemente si buscas asistir o llevar la capacitación a tu equipo."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F5F7F9] px-4 py-3 text-sm text-[#0B111E] placeholder:text-slate-400 focus:border-[#00D492] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00E5A3] px-6 py-3.5 text-sm font-bold text-[#0B111E] shadow-[0_8px_24px_rgba(0,229,163,0.3)] transition-colors hover:bg-[#00FFBE]"
              >
                <Send className="h-4 w-4" />
                Enviar solicitud
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#00E5A3]/20 text-[#059669]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-3xl font-bold text-[#0B111E]">
              Solicitud registrada
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Gracias, <span className="font-semibold text-[#0B111E]">{name}</span>.
              Revisaremos tu solicitud ({format}) para{' '}
              <span className="font-semibold text-[#0B111E]">{company}</span> y te
              contactaremos al <span className="font-semibold text-[#0B111E]">{phone}</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 rounded-full bg-[#0B111E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#00E5A3] hover:text-[#0B111E]"
            >
              Cerrar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
