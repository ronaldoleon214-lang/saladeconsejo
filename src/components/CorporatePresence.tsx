import { Building2, Camera, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { useState } from 'react';
import { EVENT_CASES, type EventCase } from '../data/content';

export function CorporatePresence() {
  const [selectedId, setSelectedId] = useState<string>(EVENT_CASES[0].id);
  const [lightboxCase, setLightboxCase] = useState<EventCase | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const activeIndex = Math.max(
    0,
    EVENT_CASES.findIndex((c) => c.id === selectedId),
  );
  const activeCase = EVENT_CASES[activeIndex] ?? EVENT_CASES[0];

  const goPrevCase = () => {
    const prevIdx = (activeIndex - 1 + EVENT_CASES.length) % EVENT_CASES.length;
    setSelectedId(EVENT_CASES[prevIdx].id);
  };

  const goNextCase = () => {
    const nextIdx = (activeIndex + 1) % EVENT_CASES.length;
    setSelectedId(EVENT_CASES[nextIdx].id);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    setDragOffset(e.touches[0].clientX - touchStartX);
  };

  const handleTouchEnd = () => {
    if (touchStartX !== null && Math.abs(dragOffset) > 65) {
      if (dragOffset < 0) goNextCase();
      else goPrevCase();
    }
    setTouchStartX(null);
    setIsDragging(false);
    setDragOffset(0);
  };

  const openLightbox = (eventCase: EventCase, startIndex = 0) => {
    setLightboxCase(eventCase);
    setPhotoIndex(startIndex);
  };

  return (
    <section
      id="trayectoria"
      className="border-t border-slate-200/80 bg-[#ECF3F1] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
              Presencia Corporativa & Ediciones
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#0B111E] sm:text-5xl">
              Empresas e instituciones que ya vivieron la sesión.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Conferencias y capacitaciones adaptadas a la realidad comercial y operativa de
            cada organización.
          </p>
        </div>

        {/* Pill Selector (horizontal scroll on mobile, wrap on desktop) */}
        <div className="no-scrollbar -mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 sm:gap-2.5">
          {EVENT_CASES.map((item) => {
            const isSelected = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                  isSelected
                    ? 'bg-[#0B111E] text-[#00FFBE] shadow-md'
                    : 'bg-white text-slate-600 hover:bg-white/90 hover:text-[#0B111E]'
                }`}
              >
                {item.organization}
              </button>
            );
          })}
        </div>

        {/* Mobile Infinite Swipeable Carousel Controls */}
        <div className="mt-4 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={goPrevCase}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B111E] shadow-sm ring-1 ring-slate-200 active:scale-95"
            aria-label="Organización anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {EVENT_CASES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-label={`Ver ${item.organization}`}
                className={`h-2 rounded-full transition-all ${
                  item.id === activeCase.id
                    ? 'w-6 bg-[#0B111E]'
                    : 'w-2 bg-slate-300'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNextCase}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B111E] shadow-sm ring-1 ring-slate-200 active:scale-95"
            aria-label="Siguiente organización"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Smooth Sliding Infinite Carousel */}
        <div
          className="mt-5 overflow-hidden lg:hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={`flex ${
              isDragging ? 'transition-none' : 'transition-transform duration-300 ease-out'
            }`}
            style={{
              transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
            }}
          >
            {EVENT_CASES.map((item) => (
              <div key={item.id} className="w-full shrink-0 pr-0">
                <div className="space-y-4">
                  <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#059669]">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5" />
                        {item.sector}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[#0B111E]">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#059669]">{item.focus}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-xs font-medium text-slate-500">
                        {item.photos.length} fotografías
                      </span>
                      <button
                        type="button"
                        onClick={() => openLightbox(item, 0)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5A3]/15 px-3.5 py-1.5 text-xs font-bold text-[#047857]"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        Ver galería
                      </button>
                    </div>
                  </div>

                  {item.photos.length > 0 && (
                    <div
                      className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
                      onTouchStart={(e) => e.stopPropagation()}
                      onTouchMove={(e) => e.stopPropagation()}
                      onTouchEnd={(e) => e.stopPropagation()}
                    >
                      {item.photos.map((photo, pIdx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => openLightbox(item, pIdx)}
                          className={`group relative shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-sm ${
                            item.photos.length > 1 ? 'w-[84%]' : 'w-full'
                          }`}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B111E]">
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              className="h-full w-full object-contain"
                            />
                            {item.photos.length > 1 && (
                              <span className="absolute right-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                                {pIdx + 1} / {item.photos.length}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between bg-white px-4 py-2.5 text-left">
                            <span className="line-clamp-1 text-xs font-semibold text-[#0B111E]">
                              {photo.caption}
                            </span>
                            <span className="shrink-0 pl-2 text-xs font-bold text-[#059669]">
                              Ampliar
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Featured Active Case */}
        <div className="mt-8 hidden gap-6 lg:grid lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-3xl bg-white p-7 shadow-sm sm:p-9 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#059669]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  {activeCase.sector}
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeCase.location}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold text-[#0B111E]">
                {activeCase.organization}
              </h3>

              <p className="mt-1.5 text-sm font-semibold text-[#059669]">{activeCase.focus}</p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeCase.summary}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  Ejes trabajados en sesión
                </p>
                <ul className="mt-3 space-y-2">
                  {activeCase.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D492]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">
                {activeCase.photos.length > 0
                  ? `${activeCase.photos.length} fotografías disponibles`
                  : 'Galería fotográfica en preparación'}
              </span>
              {activeCase.photos.length > 0 && (
                <button
                  type="button"
                  onClick={() => openLightbox(activeCase, 0)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#00E5A3]/15 px-4 py-2 text-xs font-bold text-[#047857] transition-colors hover:bg-[#00E5A3] hover:text-[#0B111E]"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Ver galería
                </button>
              )}
            </div>
          </div>

          {/* Photo Grid / Collage */}
          <div className="lg:col-span-7">
            {activeCase.photos.length > 3 ? (
              <div className="grid h-full auto-rows-[115px] grid-cols-2 gap-3 sm:auto-rows-[140px] sm:grid-cols-4">
                {activeCase.photos.map((photo, index) => {
                  const spanClass =
                    index === 0
                      ? 'col-span-2 row-span-2'
                      : index === 5
                        ? 'col-span-2 row-span-1'
                        : 'col-span-1 row-span-1';

                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => openLightbox(activeCase, index)}
                      className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm ${spanClass}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 py-2 text-left">
                        <span className="line-clamp-1 text-[11px] font-medium text-white">
                          {photo.caption}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeCase.photos.length > 0 ? (
              <div className="grid h-full gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => openLightbox(activeCase, 0)}
                  className="group relative overflow-hidden rounded-3xl bg-white shadow-sm sm:col-span-2"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B111E]">
                    <img
                      src={activeCase.photos[0].src}
                      alt={activeCase.photos[0].caption}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-white px-5 py-3 text-left">
                    <span className="text-xs font-semibold text-[#0B111E]">
                      {activeCase.photos[0].caption}
                    </span>
                    <span className="text-xs font-bold text-[#059669]">Ampliar</span>
                  </div>
                </button>

                {activeCase.photos.slice(1).map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => openLightbox(activeCase, index + 1)}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-sm"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="bg-white px-4 py-2.5 text-left">
                      <span className="line-clamp-1 text-xs font-medium text-slate-600 group-hover:text-[#0B111E]">
                        {photo.caption}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-3xl border border-dashed border-emerald-400/50 bg-white/80 p-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#00E5A3]/20 text-[#059669]">
                  <Camera className="h-6 w-6" />
                </div>
                <p className="mt-4 font-display text-2xl font-bold text-[#0B111E]">
                  Galería de {activeCase.organization}
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  Espacio listo para integrar las fotografías de la sesión en{' '}
                  <span className="font-semibold text-[#0B111E]">
                    {activeCase.organization}
                  </span>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setLightboxCase(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#059669]">
                  {lightboxCase.sector} · {lightboxCase.location}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B111E]">
                  {lightboxCase.organization}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCase(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:text-[#0B111E]"
                aria-label="Cerrar galería"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {lightboxCase.photos.length > 0 && (
              <div className="mt-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0B111E]">
                  <img
                    src={lightboxCase.photos[photoIndex].src}
                    alt={lightboxCase.photos[photoIndex].caption}
                    className="h-full w-full object-contain"
                  />
                  {lightboxCase.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIndex(
                            (prev) =>
                              (prev - 1 + lightboxCase.photos.length) %
                              lightboxCase.photos.length,
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#0B111E] shadow hover:bg-[#00E5A3]"
                        aria-label="Foto anterior"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIndex((prev) => (prev + 1) % lightboxCase.photos.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#0B111E] shadow hover:bg-[#00E5A3]"
                        aria-label="Siguiente foto"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>{lightboxCase.photos[photoIndex].caption}</span>
                  <span>
                    {photoIndex + 1} / {lightboxCase.photos.length}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
