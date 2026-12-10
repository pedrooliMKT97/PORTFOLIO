import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Send } from 'lucide-react';
import {
  PROFILE_COPY,
  SERVICES,
  SOCIAL_LINKS,
  type Language,
} from '../data/portfolioData';
import { buildWhatsAppUrl } from '../utils/portfolioHelpers';
import { SocialBrandIcon } from './SocialIcons';

interface ContactViewProps {
  lang: Language;
  onBack: () => void;
}

export function ContactView({ lang, onBack }: ContactViewProps) {
  const copy = PROFILE_COPY[lang];
  const [name, setName] = useState('');
  const [selectedService, setSelectedService] = useState(
    lang === 'pt' ? SERVICES[0].titlePt : SERVICES[0].titleEn
  );
  const [message, setMessage] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const whatsAppHref = buildWhatsAppUrl({
    lang,
    name,
    service: selectedService,
    message,
  });

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'pt' ? 'Contato' : 'Contact'}
      data-testid="contact-view"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-40 bg-[#052c24] flex flex-col overflow-hidden"
    >
      {/* Centered Top Bar */}
      <header className="shrink-0 border-b border-[#fffbe2]/15 bg-[#04241d] px-4 sm:px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            data-testid="contact-back-btn"
            className="back-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffbe2] text-[#151515] text-sm font-semibold hover:bg-[#ffc800] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{copy.back}</span>
          </button>

          <h1 className="font-display text-3xl sm:text-4xl text-[#fffbe2] leading-none truncate">
            {lang === 'pt' ? 'Contato' : 'Contact'}
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl text-[#fffbe2] leading-tight">
                {copy.contactTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#fffbe2]/70 mt-3 leading-relaxed">
                {copy.contactSub}
              </p>
            </div>

            <div className="space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#0a3e33] border border-[#fffbe2]/18 hover:border-[#ffc800]/70 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      style={{ backgroundColor: social.color }}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0"
                    >
                      <SocialBrandIcon id={social.id} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#fffbe2]">
                        {social.label}
                      </div>
                      <div className="text-xs text-[#fffbe2]/60 truncate">
                        {social.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#fffbe2]/50 group-hover:text-[#ffc800] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Interactive WhatsApp Brief Composer */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0a3e33] border border-[#fffbe2]/18 p-6 sm:p-7 space-y-5">
            <h3 className="font-display text-2xl text-[#fffbe2]">{copy.briefTitle}</h3>

            <div className="space-y-2">
              <label
                htmlFor="brief-name"
                className="block text-xs font-medium text-[#fffbe2]/75"
              >
                {copy.briefNameLabel}
              </label>
              <input
                id="brief-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.briefNamePlaceholder}
                className="w-full rounded-xl bg-[#052c24] border border-[#fffbe2]/20 px-4 py-2.5 text-sm text-[#fffbe2] placeholder:text-[#fffbe2]/40 focus:outline-none focus:border-[#ffc800]"
              />
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#fffbe2]/75">
                {copy.briefServiceLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((svc) => {
                  const label = lang === 'pt' ? svc.titlePt : svc.titleEn;
                  const active = selectedService === label;
                  return (
                    <button
                      key={svc.titlePt}
                      type="button"
                      onClick={() => setSelectedService(label)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#ffc800] text-[#151515] font-semibold'
                          : 'bg-[#fffbe2]/8 text-[#fffbe2]/75 hover:bg-[#fffbe2]/15 hover:text-[#fffbe2]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="brief-message"
                className="block text-xs font-medium text-[#fffbe2]/75"
              >
                {copy.briefMessageLabel}
              </label>
              <textarea
                id="brief-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={copy.briefMessagePlaceholder}
                className="w-full rounded-xl bg-[#052c24] border border-[#fffbe2]/20 px-4 py-3 text-sm text-[#fffbe2] placeholder:text-[#fffbe2]/40 focus:outline-none focus:border-[#ffc800] resize-none"
              />
            </div>

            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-cta"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#ffc800] hover:brightness-105 text-[#151515] text-sm font-bold transition"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{copy.briefSubmit}</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
