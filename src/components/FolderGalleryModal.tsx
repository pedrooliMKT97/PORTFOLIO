import { useEffect, useState, type CSSProperties } from 'react';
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
import {
  getItemsForFolder,
  preloadImages,
  thumbOf,
  wrapIndex,
} from '../utils/portfolioHelpers';
import { CONTENT_DELAY, RevealShell, type OriginRect } from '../utils/reveal';

interface FolderGalleryModalProps {
  folder: FolderConfig;
  lang: Language;
  onBack: () => void;
  originRect?: OriginRect | null;
}

/** Entrada escalonada feita em CSS (compositor), sem um motion por card. */
function enterStyle(idx: number, step = 0.04): CSSProperties {
  return { animationDelay: `${CONTENT_DELAY + Math.min(idx * step, 0.4)}s` };
}

/** Mostra a miniatura na hora e troca pela imagem cheia quando ela termina de carregar. */
function ProgressiveImg({
  full,
  alt,
  className,
}: {
  full: string;
  alt: string;
  className?: string;
}) {
  const thumb = thumbOf(full);
  const [src, setSrc] = useState(thumb);

  useEffect(() => {
    setSrc(thumb);
    if (thumb === full) return;
    let alive = true;
    const img = new Image();
    img.decoding = 'async';
    img.src = full;
    img
      .decode()
      .catch(() => undefined)
      .then(() => alive && setSrc(full));
    return () => {
      alive = false;
    };
  }, [full, thumb]);

  return <img src={src} alt={alt} decoding="async" className={className} />;
}

function fullSrcOf(item: PortfolioItem): string {
  if (item.type === 'site') return item.fullSrc;
  if (item.type === 'id' && item.slides) return item.slides[0];
  return item.src;
}

export function FolderGalleryModal({ folder, lang, onBack, originRect }: FolderGalleryModalProps) {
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

  // No lightbox: já baixa o anterior e o próximo para a navegação ficar instantânea
  useEffect(() => {
    if (activeIndex === null || items.length < 2) return;
    const next = items[wrapIndex(activeIndex, 1, items.length)];
    const prev = items[wrapIndex(activeIndex, -1, items.length)];
    preloadImages([fullSrcOf(next), fullSrcOf(prev)]);
  }, [activeIndex, items]);

  // Manual da marca: pré-carrega a próxima prancha
  useEffect(() => {
    if (activeItem?.type !== 'id' || !activeItem.slides) return;
    const s = activeItem.slides;
    preloadImages([s[wrapIndex(manualSlideIndex, 1, s.length)]]);
  }, [activeItem, manualSlideIndex]);

  const openItem = (index: number) => {
    setManualSlideIndex(0);
    setActiveIndex(index);
  };

  const title = lang === 'pt' ? folder.titlePt : folder.titleEn;

  return (
    <RevealShell
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-testid={`gallery-view-${folder.id}`}
      originRect={originRect}
      panelColor="#0c0c0c"
      className="flex flex-col overflow-hidden"
    >
      {/* Top Bar with Centered Back Button + Title (no subtitle) */}
      <header className="shrink-0 border-b border-[#fffbe2]/12 bg-[#151515] px-4 sm:px-8 py-4">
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
      <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {folder.id === 'edicao-video' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {items.map((item, idx) => {
                if (item.type !== 'video') return null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openItem(idx)}
                    style={enterStyle(idx, 0.05)}
                    className={`g-in group relative aspect-[9/16] ${idx === 0 ? 'lg:col-span-2 lg:row-span-2 lg:aspect-auto' : ''} rounded-2xl overflow-hidden bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/60 text-left cursor-pointer gallery-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]`}
                  >
                    <img
                      src={thumbOf(item.src)}
                      alt={item.title}
                      loading={idx < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={(e) => {
                        const img = e.currentTarget;
                        const fallback = `https://i.ytimg.com/vi/${item.ytId}/hqdefault.jpg`;
                        if (img.src !== fallback) img.src = fallback;
                      }}
                      className="gallery-media w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-300" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="play-chip w-12 h-12 rounded-full bg-[#fffbe2] group-hover:bg-[#ffc800] text-[#151515] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {folder.id === 'landing-pages' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item, idx) => {
                if (item.type !== 'site') return null;
                return (
                  <article
                    key={item.id}
                    style={enterStyle(idx, 0.06)}
                    className="g-in group rounded-2xl bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/50 overflow-hidden flex flex-col gallery-card"
                  >
                    <button
                      type="button"
                      onClick={() => openItem(idx)}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
                    >
                      <img
                        src={thumbOf(item.src)}
                        alt={item.title}
                        decoding="async"
                        className="gallery-media w-full h-full object-cover object-top"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="play-chip opacity-0 group-hover:opacity-100 w-12 h-12 rounded-full bg-[#ffc800] text-[#151515] inline-flex items-center justify-center transition-opacity duration-300">
                          <Maximize2 className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {folder.id === 'identidade-visual' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, idx) => {
                if (item.type !== 'id') return null;
                return (
                  <article
                    key={item.id}
                    style={enterStyle(idx, 0.06)}
                    className="g-in group rounded-2xl bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/50 overflow-hidden flex flex-col gallery-card"
                  >
                    <button
                      type="button"
                      onClick={() => openItem(idx)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0a0a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
                    >
                      <img
                        src={thumbOf(item.src)}
                        alt={item.title}
                        decoding="async"
                        className="gallery-media w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="play-chip opacity-0 group-hover:opacity-100 w-12 h-12 rounded-full bg-[#ffc800] text-[#151515] inline-flex items-center justify-center transition-opacity duration-300">
                          {item.slides ? (
                            <BookOpen className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <Maximize2 className="w-5 h-5" aria-hidden="true" />
                          )}
                        </span>
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {(folder.id === 'design-grafico' || folder.id === 'social-media') && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {items.map((item, idx) => {
                if (item.type !== 'art') return null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openItem(idx)}
                    style={enterStyle(idx, 0.035)}
                    className="g-in group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#151515] border border-[#fffbe2]/12 hover:border-[#ffc800]/60 text-left cursor-pointer gallery-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
                  >
                    <img
                      src={thumbOf(item.src)}
                      alt={item.title}
                      loading={idx < 10 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="gallery-media w-full h-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="play-chip opacity-0 group-hover:opacity-100 w-11 h-11 rounded-full bg-[#ffc800] text-[#151515] inline-flex items-center justify-center transition-opacity duration-300">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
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
            className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col p-4 sm:p-6"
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
                <ProgressiveImg
                  key={activeItem.id}
                  full={activeItem.src}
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
                  <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scrollbar rounded-xl border border-[#fffbe2]/15 bg-[#151515]">
                    <img
                      key={activeItem.id}
                      src={activeItem.fullSrc}
                      alt={activeItem.title}
                      decoding="async"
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
                          decoding="async"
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
                      <ProgressiveImg
                        key={activeItem.id}
                        full={activeItem.src}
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
    </RevealShell>
  );
}
