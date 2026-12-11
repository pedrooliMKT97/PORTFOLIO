import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { FolderConfig, Language } from '../data/portfolioData';
import { preloadFolder } from '../utils/portfolioHelpers';

interface FolderCardProps {
  folder: FolderConfig;
  lang: Language;
  index: number;
  isReady?: boolean;
  onOpen: (id: FolderConfig['id'], el: Element) => void;
}

export function FolderCard({ folder, lang, index, isReady = true, onOpen }: FolderCardProps) {
  const title = lang === 'pt' ? folder.titlePt : folder.titleEn;

  return (
    <motion.button
      type="button"
      onClick={(e) => onOpen(folder.id, e.currentTarget)}
      onPointerEnter={() => preloadFolder(folder.id, 'high')}
      onFocus={() => preloadFolder(folder.id, 'high')}
      aria-label={title}
      data-testid={`folder-btn-${folder.id}`}
      initial={{ opacity: 0, y: 32, scale: 0.94 }}
      animate={isReady ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{
        duration: 0.75,
        delay: 0.3 + index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
      whileTap={{ scale: 0.985, transition: { duration: 0.12 } }}
      className="folder-card group relative w-full aspect-[3407/2128] text-left cursor-pointer rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc800]"
    >
      {/* Selo "abrir" que aparece no hover */}
      <span
        aria-hidden="true"
        className="folder-open-chip absolute z-20 right-[5%] top-[19%] w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ffc800] text-[#151515] flex items-center justify-center"
      >
        <ArrowUpRight className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
      </span>

      {lang === 'pt' ? (
        <img
          src={folder.imageSrc}
          alt={title}
          width={1300}
          height={812}
          decoding="async"
          className="relative z-10 w-full h-full object-contain pointer-events-none"
          draggable={false}
        />
      ) : (
        <div className="relative z-10 w-full h-full pointer-events-none select-none">
          {/* Exact Dark Charcoal Folder SVG Replica for English Titles */}
          <svg
            viewBox="0 0 3407 2128"
            className="w-full h-full block"
            aria-hidden="true"
          >
            {/* Dark Folder Front matching #151515 + subtle cream border */}
            <path
              d="M 4,190 Q 4,4 190,4 L 975,4 C 1170,4 1235,280 1425,280 L 3217,280 Q 3403,280 3403,466 L 3403,1938 Q 3403,2124 3217,2124 L 190,2124 Q 4,2124 4,1938 Z"
              fill="#151515"
              stroke="rgba(255,251,226,0.22)"
              strokeWidth="4"
            />
          </svg>

          {/* Overlapping Instrument Serif Typography: Cream (#fffbe2) + Italic Yellow (#ffc800) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-[6%]">
            <span
              className="font-display text-[#fffbe2] leading-[0.82] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.6rem, 3.6vw, 3.25rem)' }}
            >
              {folder.enLine1}
            </span>
            <span
              className="font-display italic text-[#ffc800] leading-[0.82] tracking-[-0.02em] -mt-[0.18em]"
              style={{ fontSize: 'clamp(1.6rem, 3.6vw, 3.25rem)' }}
            >
              {folder.enLine2}
            </span>
          </div>
        </div>
      )}
    </motion.button>
  );
}
