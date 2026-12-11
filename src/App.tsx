import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FOLDERS,
  type ActiveModal,
  type Language,
} from './data/portfolioData';
import { getFolderConfig, preloadFolder } from './utils/portfolioHelpers';
import { ProfileCard } from './components/ProfileCard';
import { FolderCard } from './components/FolderCard';
import { FolderGalleryModal } from './components/FolderGalleryModal';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { IntroOverlay, shouldShowIntro } from './components/IntroOverlay';
import { TiltCard } from './components/TiltCard';
import { rectFromElement, type OriginRect } from './utils/reveal';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Só baixa o código da mão no desktop (mouse de verdade e sem "reduzir movimento")
const SantaHand = lazy(() => import('./components/SantaHand'));

function useDesktopPointer() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    // ?mao na URL força a mão (para testar com "reduzir movimento" ligado)
    const force = new URLSearchParams(window.location.search).has('mao');
    const update = () => setOk(fine.matches && (force || !calm.matches));
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);
  return ok;
}

export default function App() {
  const [lang, setLang] = useState<Language>('pt');
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);

  const openModal = (id: ActiveModal, el?: Element | null) => {
    setOriginRect(rectFromElement(el ?? null));
    setActiveModal(id);
  };
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const [isReady, setIsReady] = useState(() => !shouldShowIntro());

  const handleReveal = useCallback(() => setIsReady(true), []);
  const handleIntroFinish = useCallback(() => setShowIntro(false), []);
  const isDesktop = useDesktopPointer();

  // Depois que a página aparece, baixa as miniaturas das pastas aos poucos,
  // quando o navegador está ocioso → abrir uma pasta fica instantâneo.
  useEffect(() => {
    if (!isReady) return;
    const ids = FOLDERS.map((f) => f.id);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let handle = 0;
    let i = 0;
    const next = () => {
      if (i >= ids.length) return;
      preloadFolder(ids[i++]);
      handle = w.requestIdleCallback
        ? w.requestIdleCallback(next, { timeout: 3000 })
        : window.setTimeout(next, 400);
    };
    const start = window.setTimeout(next, 1200);
    return () => {
      window.clearTimeout(start);
      if (w.cancelIdleCallback) w.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, [isReady]);

  const activeFolder =
    activeModal && activeModal !== 'quem-sou-eu' && activeModal !== 'contato'
      ? getFolderConfig(activeModal)
      : undefined;

  return (
    <div className="min-h-screen w-full bg-[#052c24] text-[#fffbe2] flex items-center justify-center px-5 py-6 sm:px-6 lg:px-8 lg:py-6">
      <main
        aria-label="Portfólio de Pedro Oliveira"
        className="w-full max-w-[1380px] mx-auto"
      >
        {/* Asymmetric Bento Grid aligned edge-to-edge top and bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-[38.3fr_53.2fr_8.6fr] gap-4 lg:gap-4 items-stretch">
          {/* Left Column: Flippable Cream Profile Card with Left-Edge US/BR Flags */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={isReady ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT }}
            className="w-full max-w-[440px] mx-auto lg:max-w-none flex items-stretch"
          >
            <TiltCard>
            <ProfileCard
              lang={lang}
              onChangeLang={setLang}
              isFlipped={isCardFlipped}
              onToggleFlip={() => setIsCardFlipped((prev) => !prev)}
              onOpenAbout={() => openModal('quem-sou-eu')}
            />
            </TiltCard>
          </motion.div>

          {/* Center Column: 2x3 Grid of 6 Charcoal & Gold Folders */}
          <div
            id="portfolio-folders"
            className="w-full max-w-[440px] mx-auto lg:max-w-none flex flex-col justify-between scroll-mt-5"
          >
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:gap-4 h-full content-between">
              {FOLDERS.map((folder, index) => (
                <FolderCard
                  key={folder.id}
                  folder={folder}
                  lang={lang}
                  index={index}
                  isReady={isReady}
                  onOpen={(id, el) => openModal(id, el)}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Full-Height Dark Charcoal CONTATO / CONTACT Bar */}
          <div className="flex items-stretch max-w-[440px] w-full mx-auto lg:max-w-none">
            <motion.button
              type="button"
              onClick={(e) => openModal('contato', e.currentTarget)}
              aria-label={lang === 'pt' ? 'Abrir contato' : 'Open contact'}
              data-testid="contact-bar-btn"
              initial={{ opacity: 0, y: 28 }}
              animate={isReady ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE_OUT }}
              whileHover={{ y: -6, transition: { duration: 0.45, ease: EASE_OUT } }}
              whileTap={{ scale: 0.985, transition: { duration: 0.12 } }}
              className="contact-bar-card group relative w-full aspect-[6/1] lg:aspect-auto lg:h-full rounded-[14px] overflow-hidden cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
            >
              {lang === 'pt' ? (
                <img
                  src="/assets/aistudio/Group_55_ef68b895.webp"
                  alt="Contato"
                  className="hidden lg:block w-full h-full object-fill rounded-[14px] pointer-events-none"
                  draggable={false}
                />
              ) : (
                <div className="hidden lg:flex w-full h-full rounded-[14px] bg-[#151515] border border-[#fffbe2]/22 items-center justify-center">
                  <span className="font-display text-[3.4rem] xl:text-[4rem] tracking-tight text-[#fffbe2] -rotate-90 whitespace-nowrap leading-none">
                    CONTACT
                  </span>
                </div>
              )}

              {/* Mobile/Tablet: Horizontal charcoal bar with thin cream border & Instrument Serif text */}
              <div className="lg:hidden w-full h-full rounded-[14px] bg-[#151515] border border-[#fffbe2]/45 flex items-center justify-center">
                <span className="font-display text-[clamp(2.35rem,11vw,3.3rem)] tracking-[-0.02em] text-[#fffbe2] leading-none">
                  {lang === 'pt' ? 'CONTATO' : 'CONTACT'}
                </span>
              </div>
            </motion.button>
          </div>
        </div>
      </main>

      {/* Active Folder Gallery / About / Contact Overlays */}
      <AnimatePresence>
        {activeFolder && (
          <FolderGalleryModal
            key={activeFolder.id}
            folder={activeFolder}
            originRect={originRect}
            lang={lang}
            onBack={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'quem-sou-eu' && (
          <AboutView
            key="quem-sou-eu"
            lang={lang}
            originRect={originRect}
            onBack={() => setActiveModal(null)}
            onOpenContact={() => openModal('contato')}
          />
        )}

        {activeModal === 'contato' && (
          <ContactView
            key="contato"
            lang={lang}
            originRect={originRect}
            onBack={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>

      {showIntro && (
        <IntroOverlay onReveal={handleReveal} onFinish={handleIntroFinish} />
      )}

      {isDesktop && !showIntro && (
        <Suspense fallback={null}>
          <SantaHand />
        </Suspense>
      )}
    </div>
  );
}
