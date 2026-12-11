import { useEffect, useRef } from 'react';
import { motion, useAnimate } from 'motion/react';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import {
  PROFILE_COPY,
  SOCIAL_LINKS,
  TOOLS,
  type Language,
} from '../data/portfolioData';
import { SocialBrandIcon } from './SocialIcons';

interface ProfileCardProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isFlipped: boolean;
  onToggleFlip: () => void;
  onOpenAbout: () => void;
}

export function ProfileCard({
  lang,
  onChangeLang,
  isFlipped,
  onToggleFlip,
  onOpenAbout,
}: ProfileCardProps) {
  const copy = PROFILE_COPY[lang];
  const [liftScope, animateLift] = useAnimate();
  const isFirstRender = useRef(true);

  // Ao virar: o cartão "levanta" da mesa, gira e assenta de volta
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    animateLift(
      liftScope.current,
      { scale: [1, 0.9, 1.02, 1], y: [0, -18, 0, 0] },
      { duration: 0.9, times: [0, 0.4, 0.8, 1], ease: [0.16, 1, 0.3, 1] }
    );
  }, [isFlipped, animateLift, liftScope]);

  return (
    <div
      ref={liftScope}
      className="relative w-full aspect-[5026/6708] perspective-1600 select-none"
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 70, damping: 13, mass: 1 }}
      >
        {/* FRONT FACE */}
        <div
          className={`absolute inset-0 backface-hidden ${
            isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <div className="relative w-full h-full">
            <img
              src="/assets/aistudio/Group_54_640fcac9.webp"
              alt="Pedro Oliveira — peagá criativo"
              width={1500}
              height={2002}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-contain pointer-events-none"
              draggable={false}
            />

            {/* Main clickable surface to flip the card */}
            <button
              type="button"
              onClick={onToggleFlip}
              aria-label={copy.flipHint}
              aria-pressed={isFlipped}
              data-testid="profile-card-flip-btn"
              className="absolute left-0 right-0 top-0 bottom-[11.5%] z-10 rounded-[22px] cursor-pointer focus-visible:outline-none"
            />

            {/* Interactive Language Flag Tabs on Left Edge: US & BR */}
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-label="English (US)"
              aria-pressed={lang === 'en'}
              title="English (US)"
              data-testid="lang-btn-en"
              style={{ left: '0%', top: '40.47%', width: '10.51%', height: '4.71%' }}
              className={`absolute z-20 rounded-r-sm cursor-pointer transition-opacity duration-150 focus-visible:outline-none ${
                lang === 'en'
                  ? 'bg-transparent opacity-100'
                  : 'bg-black/35 opacity-85 hover:opacity-100 hover:bg-black/15'
              }`}
            />

            <button
              type="button"
              onClick={() => onChangeLang('pt')}
              aria-label="Português (BR)"
              aria-pressed={lang === 'pt'}
              title="Português (BR)"
              data-testid="lang-btn-pt"
              style={{ left: '0%', top: '45.41%', width: '10.51%', height: '4.71%' }}
              className={`absolute z-20 rounded-r-sm cursor-pointer transition-opacity duration-150 focus-visible:outline-none ${
                lang === 'pt'
                  ? 'bg-transparent opacity-100'
                  : 'bg-black/35 opacity-85 hover:opacity-100 hover:bg-black/15'
              }`}
            />

            {/* Mobile-only bottom scroll prompt pill matching mobile mockup.
                Sem translate (que criava uma camada própria e "vazava" espelhada no verso)
                e escondida enquanto o card está virado. */}
            <div
              style={{ top: '77.9%' }}
              className={`lg:hidden absolute inset-x-0 z-20 flex justify-center backface-hidden flip-hide ${
                isFlipped ? 'is-hidden' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  const target = document.getElementById('portfolio-folders');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                aria-label={copy.mobileScrollPrompt}
                aria-hidden={isFlipped}
                tabIndex={isFlipped ? -1 : 0}
                data-testid="mobile-scroll-prompt-btn"
                className="px-3 py-1 rounded-[6px] bg-[#151515] border border-[#fffbe2]/40 text-[#fffbe2] font-display text-[clamp(1.1rem,5.2vw,1.5rem)] leading-none tracking-[-0.01em] whitespace-nowrap cursor-pointer hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
              >
                {copy.mobileScrollPrompt}
              </button>
            </div>

            {/* 5 Interactive Social Circles — Icons ALWAYS visible inside circles */}
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (${social.handle})`}
                data-testid={`social-dot-${social.id}`}
                style={{
                  left: social.position.left,
                  top: '89.36%',
                  width: social.position.width,
                  height: '5.98%',
                  backgroundColor: social.color,
                }}
                className="group/dot absolute z-20 rounded-full flex items-center justify-center text-white cursor-pointer transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none"
              >
                <SocialBrandIcon id={social.id} className="w-[54%] h-[54%]" />

                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/dot:opacity-100 group-focus-visible/dot:opacity-100 transition-opacity duration-150 px-2 py-0.5 rounded bg-[#151515] text-[#fffbe2] text-[11px] font-medium whitespace-nowrap border border-[#fffbe2]/15">
                  {social.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* BACK FACE: Warm Cream (#fffbe2), Charcoal (#151515), Yellow Accent (#ffc800) — Fits completely without scrolling */}
        <div
          className={`absolute inset-0 backface-hidden rotate-y-180 ${
            isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="relative w-full h-full">
            <div
              data-testid="profile-card-back"
              className="absolute inset-0 rounded-[22px] lg:rounded-[28px] bg-[#fffbe2] text-[#151515] px-3.5 py-3 sm:px-4 sm:py-4 xl:px-6 xl:py-5 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Controls Row (Centered) */}
              <div className="flex items-center justify-center gap-2 shrink-0">
                <div
                  role="group"
                  aria-label={lang === 'pt' ? 'Idioma' : 'Language'}
                  className="inline-flex items-center rounded-full bg-[#151515]/8 p-0.5 text-[10px] xl:text-[11px] font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLang('pt')}
                    className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                      lang === 'pt'
                        ? 'bg-[#151515] text-[#ffc800]'
                        : 'text-[#151515]/60 hover:text-[#151515]'
                    }`}
                  >
                    BR
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#151515] text-[#ffc800]'
                        : 'text-[#151515]/60 hover:text-[#151515]'
                    }`}
                  >
                    US
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onToggleFlip}
                  aria-label={copy.flipBack}
                  data-testid="profile-card-flip-back-btn"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#151515] text-[#fffbe2] text-[10px] sm:text-[11px] xl:text-xs font-medium hover:bg-[#2a2a2a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCw className="w-3 h-3 text-[#ffc800]" aria-hidden="true" />
                  <span>{copy.flipBack}</span>
                </button>
              </div>

              {/* Centered Funnel Body */}
              <div className="flex flex-col items-center text-center my-auto py-1">
                <img
                  src="/portfolio-assets/thumbs/pedro-card-photo.webp"
                  alt={copy.name}
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 sm:w-11 sm:h-11 xl:w-13 xl:h-13 rounded-full object-cover object-top border border-[#151515]/15 shrink-0"
                />
                <h2 className="font-display text-lg sm:text-2xl xl:text-3xl leading-none text-[#151515] mt-1 sm:mt-1.5">
                  Pedro <span className="italic">Oliveira</span>
                </h2>
                <p className="text-[9.5px] sm:text-[11px] xl:text-xs text-[#151515]/60 mt-0.5">
                  {copy.brand} · {lang === 'pt' ? 'Designer Gráfico' : 'Graphic Designer'}
                </p>

                {/* Bio Funnel */}
                <p className="font-display text-[15px] sm:text-lg xl:text-2xl leading-[1.15] text-[#151515] max-w-[29ch] mx-auto mt-1.5 sm:mt-2.5">
                  {copy.bioLead}
                </p>
                <p className="text-[10px] sm:text-[11px] xl:text-xs leading-[1.32] sm:leading-[1.45] text-[#151515]/75 max-w-[39ch] mx-auto mt-1 sm:mt-1.5">
                  {copy.bioBody}
                </p>

                {/* Centered Stats */}
                <div className="w-full max-w-[270px] sm:max-w-[295px] mx-auto grid grid-cols-3 gap-1.5 pt-1.5 mt-1.5 sm:pt-2.5 sm:mt-2.5 border-t border-[#151515]/12">
                  {copy.facts.map((fact) => (
                    <div key={fact.label} className="text-center">
                      <div className="font-display text-base sm:text-xl xl:text-2xl text-[#151515] tabular-nums leading-none">
                        {fact.value}
                      </div>
                      <div className="text-[8.5px] sm:text-[9.5px] xl:text-[10px] leading-[1.15] text-[#151515]/65 mt-0.5">
                        {fact.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Centered Tools + About CTA */}
                <div className="w-full max-w-[270px] mx-auto pt-1.5 mt-1.5 sm:pt-2.5 sm:mt-2.5 border-t border-[#151515]/12 flex flex-col items-center">
                  <div className="flex items-center justify-center gap-1 sm:gap-1.5 flex-wrap">
                    {TOOLS.map((tool) => (
                      <div
                        key={tool.id}
                        title={tool.name}
                        className="w-5.5 h-5.5 sm:w-7 sm:h-7 xl:w-8 xl:h-8 rounded-md sm:rounded-lg bg-[#151515]/6 border border-[#151515]/10 flex items-center justify-center p-1 sm:p-1.5"
                      >
                        <img
                          src={tool.icon}
                          alt={tool.name}
                          className={`w-full h-full object-contain ${
                            tool.id === 'capcut' || tool.id === 'chatgpt' ? 'invert' : ''
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="mt-1.5 sm:mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#ffc800] text-[#151515] text-[10px] sm:text-[11px] xl:text-xs font-semibold hover:brightness-95 transition cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'pt' ? 'Abrir Quem sou eu?' : 'Open Who am I?'}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Centered Bottom Social Circles */}
              <div className="pt-1.5 sm:pt-2 border-t border-[#151515]/12 flex items-center justify-center gap-2 shrink-0">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} · ${social.handle}`}
                    style={{ backgroundColor: social.color }}
                    className="w-6 h-6 sm:w-7 sm:h-7 xl:w-8 xl:h-8 rounded-full flex items-center justify-center text-white transition-opacity duration-150 hover:opacity-80"
                  >
                    <SocialBrandIcon id={social.id} className="w-3 h-3 sm:w-3.5 sm:h-3.5 xl:w-4 xl:h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
