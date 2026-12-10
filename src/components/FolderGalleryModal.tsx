import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import {
  PROFILE_COPY,
  type FolderConfig,
  type Language,
  type PortfolioItem,
} from '../data/portfolioData';
import { getItemsForFolder, wrapIndex } from '../utils/portfolioHelpers';

interface FolderGalleryModalProps {
  folder: FolderConfig;
  lang: Language;
  onBack: () => void;
}

export function FolderGalleryModal({ folder, lang, onBack }: FolderGalleryModalProps) {
  const copy = PROFILE_COPY[lang];
  const items = getItemsForFolder(folder.id);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [manualSlideIndex, setManualSlideIndex] = useState(0);

  const activeItem: PortfolioItem | null =
    activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeIndex !== null) {
          setActiveIndex(null);
        } else {
          onBack();
        }
      } else if (activeIndex !== null) {
        if (event.key === 'ArrowRight') {
          setActiveIndex((prev) =>
            prev !== null ? wrapIndex(prev, 1, items.length) : null
          );
          setManualSlideIndex(0);
        } else if (event.key === 'ArrowLeft') {
          setActiveIndex((prev) =>
            prev !== null ? wrapIndex(prev, -1, items.length) : null
          );
          setManualSlideIndex(0);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onBack]);

  const openItem = (index: number) => {
    setManualSlideIndex(0);
    setActiveIndex(index);
  };

  const title = lang === 'pt' ? folder.titlePt : folder.titleEn;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-testid={`gallery-view-${folder.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-40 bg-[#0a0a0a]/98 backdrop-blur-md flex flex-col overflow-hidden"
    >
      {/* Top Bar with Centered Back Button + Title (no subtitle) */}
      <header className="shrink-0 border-b border-[#fffbe2]/12 bg-[#151515]/95 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            data-testid="gallery-back-btn"
            className="back-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffbe2] text-[#151515] text-sm font-semibold hover:bg-[#ffc800] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{copy.back}</span>
          </button>

          <h1 className="font-display text-3xl sm:text-4xl text-[#fffbe2] leading-none truncate">
            {title}
          </h1>
        </div>
      </header>

      {/* Gallery Grid Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {folder.id === 'edicao-video' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {items.map((item, idx) => {
                if (item.type !== 'video') return null;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => openItem(idx)}
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.12 + idx * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                    className={`group relative aspect-[9/16] ${idx === 0 ? 'lg:col-span-2 lg:row-span-2 lg:aspect-auto' : ''} rounded-2xl overflow-hidden bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/60 text-left cursor-pointer gallery-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading={idx < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={(e) => {
                        const img = e.currentTarget;
                        const fallback = `https://i.ytimg.com/vi/${item.ytId}/hqdefault.jpg`;
                        if (img.src !== fallback) img.src = fallback;
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="play-chip w-12 h-12 rounded-full bg-[#fffbe2] group-hover:bg-[#ffc800] text-[#151515] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                    {idx === 0 && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#ffc800] text-[#151515] text-[10px] font-bold uppercase tracking-[0.12em]">
                        {lang === 'pt' ? 'Destaque' : 'Featured'}
                      </span>
                    )}
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs font-semibold text-[#fffbe2] line-clamp-2 leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#fffbe2]/65 mt-0.5 truncate">
                        {item.client}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}

          {folder.id === 'landing-pages' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item, idx) => {
                if (item.type !== 'site') return null;
                const kind = lang === 'pt' ? item.kindPt : item.kindEn;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + Math.min(idx * 0.06, 0.4), duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                    className="group rounded-2xl bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/50 overflow-hidden flex flex-col gallery-card"
                  >
                    <button
                      type="button"
                      onClick={() => openItem(idx)}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffbe2] text-[#151515] text-xs font-semibold">
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{copy.seePreview}</span>
                        </span>
                      </span>
                    </button>

                    <div className="p-5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="font-display text-xl text-[#fffbe2] truncate">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#fffbe2]/60 mt-0.5 truncate">{kind}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openItem(idx)}
                          className="px-3.5 py-2 rounded-lg bg-[#fffbe2]/10 hover:bg-[#fffbe2]/20 text-[#fffbe2] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copy.seePreview}
                        </button>
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ffc800] hover:brightness-95 text-[#151515] text-xs font-semibold transition-all whitespace-nowrap"
                          >
                            <span>{copy.visitSite}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-xs text-[#fffbe2]/45 whitespace-nowrap">
                            {copy.soon}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {folder.id === 'identidade-visual' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, idx) => {
                if (item.type !== 'id') return null;
                const sub = lang === 'pt' ? item.subtitlePt : item.subtitleEn;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + Math.min(idx * 0.06, 0.4), duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                    className="group rounded-2xl bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/50 overflow-hidden flex flex-col gallery-card"
                  >
                    <button
                      type="button"
                      onClick={() => openItem(idx)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0a0a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffbe2] text-[#151515] text-xs font-semibold">
                          {item.slides ? (
                            <>
                              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{copy.viewManual}</span>
                            </>
                          ) : (
                            <>
                              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{copy.seePreview}</span>
                            </>
                          )}
                        </span>
                      </span>
                    </button>

                    <div className="p-5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="font-display text-lg text-[#fffbe2] truncate">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#fffbe2]/60 mt-0.5 truncate">{sub}</p>
                      </div>
                      {item.presentationUrl && (
                        <a
                          href={item.presentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ffc800] hover:brightness-95 text-[#151515] text-xs font-semibold transition-all whitespace-nowrap shrink-0"
                        >
                          <span>{copy.seePresentation}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {(folder.id === 'design-grafico' || folder.id === 'social-media') && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {items.map((item, idx) => {
                if (item.type !== 'art') return null;
                const cat = lang === 'pt' ? item.categoryPt : item.categoryEn;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => openItem(idx)}
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.1 + Math.min(idx * 0.035, 0.45), duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/60 text-left cursor-pointer gallery-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-3.5">
                      <p className="text-xs sm:text-sm font-semibold text-[#fffbe2] leading-snug line-clamp-2">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#ffc800] mt-0.5 truncate">{cat}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-lg flex flex-col p-4 sm:p-6"
          >
            {/* Lightbox Header */}
            <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-[#fffbe2]/12">
              <div className="min-w-0">
                <h2 className="font-display text-lg sm:text-2xl text-[#fffbe2] truncate">
                  {activeItem.title}
                </h2>
                <p className="text-xs text-[#ffc800] tabular-nums">
                  {activeIndex + 1} / {items.length}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setManualSlideIndex(0);
                    setActiveIndex(wrapIndex(activeIndex, -1, items.length));
                  }}
                  aria-label={copy.previous}
                  className="w-9 h-9 rounded-full bg-[#151515] border border-[#fffbe2]/15 hover:border-[#ffc800] text-[#fffbe2] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setManualSlideIndex(0);
                    setActiveIndex(wrapIndex(activeIndex, 1, items.length));
                  }}
                  aria-label={copy.next}
                  className="w-9 h-9 rounded-full bg-[#151515] border border-[#fffbe2]/15 hover:border-[#ffc800] text-[#fffbe2] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={copy.close}
                  data-testid="lightbox-close-btn"
                  className="w-9 h-9 rounded-full bg-[#fffbe2] text-[#151515] hover:bg-[#ffc800] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Lightbox Media Stage */}
            <div className="flex-1 min-h-0 max-w-6xl w-full mx-auto py-4 flex items-center justify-center overflow-hidden">
              {activeItem.type === 'art' && (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-full max-w-full object-contain rounded-xl"
                />
              )}

              {activeItem.type === 'video' && (
                <div className="flex flex-col items-center gap-4 h-full justify-center">
                  <div className="relative h-[min(72vh,640px)] aspect-[9/16] rounded-2xl overflow-hidden bg-black border border-[#fffbe2]/15">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${activeItem.ytId}?autoplay=1&rel=0&playsinline=1`}
                      title={activeItem.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <a
                    href={activeItem.ytUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffc800] text-[#151515] text-xs font-semibold hover:brightness-95 transition"
                  >
                    <span>{copy.watchYoutube}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {activeItem.type === 'site' && (
                <div className="w-full h-full flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#151515] border border-[#fffbe2]/12">
                    <span className="text-xs text-[#fffbe2]/70">
                      {lang === 'pt'
                        ? 'Prévia em tela cheia — role para navegar pela página completa'
                        : 'Full-page preview — scroll to inspect the entire layout'}
                    </span>
                    {activeItem.url ? (
                      <a
                        href={activeItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#ffc800] hover:brightness-95 text-[#151515] text-xs font-semibold transition whitespace-nowrap"
                      >
                        <span>{copy.visitSite}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#fffbe2]/50">{copy.soon}</span>
                    )}
                  </div>
                  <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar rounded-xl border border-[#fffbe2]/15 bg-[#151515]">
                    <img
                      src={activeItem.fullSrc}
                      alt={activeItem.title}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              )}

              {activeItem.type === 'id' && (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                  {activeItem.slides ? (
                    <>
                      <div className="flex-1 min-h-0 w-full flex items-center justify-center">
                        <img
                          src={activeItem.slides[manualSlideIndex]}
                          alt={`${activeItem.title} — ${manualSlideIndex + 1}`}
                          className="max-h-full max-w-full object-contain rounded-xl"
                        />
                      </div>
                      <div className="flex items-center gap-3 flex-wrap justify-center">
                        <button
                          type="button"
                          onClick={() =>
                            setManualSlideIndex((prev) =>
                              wrapIndex(prev, -1, activeItem.slides!.length)
                            )
                          }
                          className="px-3.5 py-1.5 rounded-full bg-[#151515] border border-[#fffbe2]/15 hover:border-[#ffc800] text-[#fffbe2] text-xs font-medium cursor-pointer"
                        >
                          ← {copy.previous}
                        </button>
                        <span className="text-xs text-[#ffc800] tabular-nums">
                          {lang === 'pt' ? 'Prancha' : 'Slide'} {manualSlideIndex + 1} /{' '}
                          {activeItem.slides.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setManualSlideIndex((prev) =>
                              wrapIndex(prev, 1, activeItem.slides!.length)
                            )
                          }
                          className="px-3.5 py-1.5 rounded-full bg-[#151515] border border-[#fffbe2]/15 hover:border-[#ffc800] text-[#fffbe2] text-xs font-medium cursor-pointer"
                        >
                          {copy.next} →
                        </button>
                        {activeItem.presentationUrl && (
                          <a
                            href={activeItem.presentationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ffc800] text-[#151515] text-xs font-semibold hover:brightness-95 transition"
                          >
                            <span>{copy.seePresentation}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <img
                        src={activeItem.src}
                        alt={activeItem.title}
                        className="max-h-[75vh] max-w-full object-contain rounded-xl"
                      />
                      {activeItem.presentationUrl && (
                        <a
                          href={activeItem.presentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffc800] text-[#151515] text-xs font-semibold hover:brightness-95 transition"
                        >
                          <span>{copy.seePresentation}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
