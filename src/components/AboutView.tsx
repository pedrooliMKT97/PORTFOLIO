import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  PROFILE_COPY,
  SERVICES,
  SOCIAL_LINKS,
  TOOLS,
  type Language,
} from '../data/portfolioData';
import { SocialBrandIcon } from './SocialIcons';

interface AboutViewProps {
  lang: Language;
  onBack: () => void;
  onOpenContact: () => void;
}

export function AboutView({ lang, onBack, onOpenContact }: AboutViewProps) {
  const copy = PROFILE_COPY[lang];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'pt' ? 'Quem sou eu?' : 'Who am I?'}
      data-testid="about-view"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-40 bg-[#052c24] flex flex-col overflow-hidden"
    >
      {/* Centered Header: Back Button + Title */}
      <header className="shrink-0 border-b border-[#fffbe2]/15 bg-[#04241d] px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            data-testid="about-back-btn"
            className="back-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffbe2] text-[#151515] text-sm font-semibold hover:bg-[#ffc800] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{copy.back}</span>
          </button>

          <h1 className="font-display text-3xl sm:text-4xl text-[#fffbe2] leading-none truncate">
            {lang === 'pt' ? (
              <>
                Quem <span className="italic text-[#ffc800]">sou eu?</span>
              </>
            ) : (
              <>
                Who <span className="italic text-[#ffc800]">am I?</span>
              </>
            )}
          </h1>
        </div>
      </header>

      {/* Compact Bento Grid Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 py-5 sm:py-6 flex items-start lg:items-center">
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Bento Tile 1: Cream Card Photo + Name + Social Circles */}
          <div className="lg:col-span-4 rounded-3xl bg-[#fffbe2] p-4 text-[#151515] flex flex-col justify-between">
            <div className="rounded-2xl overflow-hidden flex-1 min-h-[260px] max-h-[430px] bg-[#2a271c]">
              <img
                src="/portfolio-assets/pedro-card-photo.jpg"
                alt={copy.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="pt-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-display text-2xl leading-none text-[#151515] truncate">
                  Pedro <span className="italic">Oliveira</span>
                </h2>
                <p className="text-[11px] text-[#151515]/65 mt-1 truncate">
                  {copy.brand}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} · ${social.handle}`}
                    style={{ backgroundColor: social.color }}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-opacity duration-150 hover:opacity-80"
                  >
                    <SocialBrandIcon id={social.id} className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bento Area (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
            {/* Bento Tile 2: Bio (Rich Emerald Surface) */}
            <div className="sm:col-span-8 rounded-2xl bg-[#0a3e33] border border-[#fffbe2]/20 p-5 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl leading-tight text-[#fffbe2]">
                {copy.bioLead}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#fffbe2]/85 mt-2.5">
                {copy.bioBody}
              </p>
            </div>

            {/* Bento Tile 3: Key Facts (Warm Cream Highlight Card) */}
            <div className="sm:col-span-4 rounded-2xl bg-[#fffbe2] text-[#151515] p-5 flex sm:flex-col justify-between gap-3">
              {copy.facts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <div className="font-display text-2xl sm:text-3xl leading-none text-[#052c24] tabular-nums">
                    {fact.value}
                  </div>
                  <div className="text-[11px] font-medium text-[#151515]/75 mt-0.5 leading-snug">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bento Tile 4: Tools & Programs (Rich Emerald Surface) */}
            <div className="sm:col-span-7 rounded-2xl bg-[#0a3e33] border border-[#fffbe2]/20 p-5 flex flex-col justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#ffc800] mb-3">
                {copy.toolsTitle}
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {TOOLS.map((tool) => (
                  <div
                    key={tool.id}
                    className="rounded-xl bg-[#052c24] border border-[#fffbe2]/15 px-2.5 py-2.5 flex flex-col items-center justify-center text-center gap-1.5"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#fffbe2]/10 flex items-center justify-center p-1 shrink-0">
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-[11px] font-medium text-[#fffbe2] whitespace-nowrap">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento Tile 5: Services (Folder Charcoal Accent matching Home Folders) */}
            <div className="sm:col-span-5 rounded-2xl bg-[#151515] border border-[#fffbe2]/22 p-5 flex flex-col justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#ffc800] mb-2.5">
                {copy.servicesTitle}
              </h3>
              <ul className="space-y-2">
                {SERVICES.map((svc, idx) => (
                  <li
                    key={svc.titlePt}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-[#fffbe2]"
                  >
                    <span className="text-[11px] font-mono text-[#ffc800] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="font-medium truncate">
                      {lang === 'pt' ? svc.titlePt : svc.titleEn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bento Tile 6: Cravo Agency (Rich Emerald Surface) */}
            <div className="sm:col-span-8 rounded-2xl bg-[#0a3e33] border border-[#ffc800]/35 p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0 space-y-1">
                <span className="text-[11px] font-semibold text-[#ffc800]">
                  {copy.agencyKicker} · Mogi Guaçu, SP
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-[#fffbe2] leading-tight">
                  {copy.agencyTitle}
                </h3>
                <a
                  href="https://www.pdrolidesigner.com.br/cravo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#fffbe2] hover:text-[#ffc800] transition-colors pt-1"
                >
                  <span>{copy.agencyCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <img
                src="/portfolio-assets/cravo/hero-studio.webp"
                alt="Cravo creative studio"
                className="hidden sm:block w-32 h-20 object-cover rounded-xl border border-[#fffbe2]/20 shrink-0"
              />
            </div>

            {/* Bento Tile 7: Direct Contact CTA (Golden Yellow) */}
            <button
              type="button"
              onClick={onOpenContact}
              className="sm:col-span-4 rounded-2xl bg-[#ffc800] text-[#151515] p-5 flex flex-col justify-between items-start text-left cursor-pointer transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fffbe2]"
            >
              <span className="text-xs font-semibold text-[#151515]/75">
                {lang === 'pt' ? 'Fale comigo' : 'Get in touch'}
              </span>
              <span className="font-display text-2xl sm:text-3xl leading-none flex items-center gap-1.5 mt-2">
                <span>{copy.whatsappBtn}</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
