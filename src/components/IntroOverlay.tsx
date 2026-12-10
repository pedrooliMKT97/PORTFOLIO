import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';

/**
 * Intro "peagá criativo"
 * 1) Escreve o nome letra a letra (máscara + blur suave) e desenha um traço amarelo.
 * 2) Transição em grid: a tela vira uma grade de blocos que se recolhem do centro
 *    para as bordas, revelando o portfólio por baixo.
 *
 * - Aparece uma vez por sessão (sessionStorage).
 * - Clique, toque ou qualquer tecla pulam direto para a transição.
 * - Respeita prefers-reduced-motion (não exibe a intro).
 */

const STORAGE_KEY = 'peaga-intro-seen';
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

const WORD_1 = 'peagá';
const WORD_2 = 'criativo';
const LETTER_STAGGER = 0.055;
const WRITE_START = 0.25;
const WRITE_END = WRITE_START + (WORD_1.length + WORD_2.length) * LETTER_STAGGER + 0.55;
const HOLD_MS = 650;

type Phase = 'write' | 'grid';

export function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

interface IntroOverlayProps {
  /** Chamado quando o grid começa a abrir (o site já pode animar a entrada). */
  onReveal: () => void;
  /** Chamado quando a intro termina e pode ser desmontada. */
  onFinish: () => void;
}

function useGridSize() {
  return useMemo(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const cols = w < 640 ? 4 : w < 1024 ? 6 : 8;
    const rows = Math.max(3, Math.ceil(h / (w / cols)));
    return { cols, rows };
  }, []);
}

function Letter({ char, index, italic }: { char: string; index: number; italic?: boolean }) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className={`inline-block ${italic ? 'italic text-[#ffc800] pr-[0.04em]' : 'text-[#fffbe2]'}`}
        initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
        animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
        transition={{
          duration: 0.6,
          delay: WRITE_START + index * LETTER_STAGGER,
          ease: EASE_OUT,
        }}
      >
        {char}
      </motion.span>
    </span>
  );
}

export function IntroOverlay({ onReveal, onFinish }: IntroOverlayProps) {
  const [phase, setPhase] = useState<Phase>('write');
  const { cols, rows } = useGridSize();

  // Avança para o grid depois que a escrita termina
  useEffect(() => {
    if (phase !== 'write') return;
    const t = window.setTimeout(() => setPhase('grid'), WRITE_END * 1000 + HOLD_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  // Pular com clique/tecla
  useEffect(() => {
    if (phase !== 'write') return;
    const skip = () => setPhase('grid');
    window.addEventListener('keydown', skip, { once: true });
    return () => window.removeEventListener('keydown', skip);
  }, [phase]);

  // Ao entrar no grid: libera o site e agenda o fim
  useEffect(() => {
    if (phase !== 'grid') return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
    onReveal();
    const maxDist = Math.hypot(cols / 2, rows / 2);
    const total = 0.15 + maxDist * 0.06 + 0.7;
    const t = window.setTimeout(onFinish, total * 1000);
    return () => window.clearTimeout(t);
  }, [phase, cols, rows, onReveal, onFinish]);

  // Trava o scroll durante a intro
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const tiles = useMemo(() => {
    const cx = (cols - 1) / 2;
    const cy = (rows - 1) / 2;
    return Array.from({ length: cols * rows }, (_, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      return { i, dist: Math.hypot(c - cx, r - cy) };
    });
  }, [cols, rows]);

  const isGrid = phase === 'grid';

  return (
    <div
      className={`fixed inset-0 z-[100] ${isGrid ? 'pointer-events-none' : 'cursor-pointer'}`}
      onClick={() => phase === 'write' && setPhase('grid')}
      role="presentation"
      aria-hidden="true"
    >
      {/* Grade de blocos (fundo da intro) */}
      <div
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {tiles.map(({ i, dist }) => (
          <motion.div
            key={i}
            className="bg-[#052c24] will-change-transform"
            initial={false}
            animate={
              isGrid
                ? { scale: 0, borderRadius: '22%' }
                : { scale: 1.02, borderRadius: '0%' }
            }
            transition={{
              duration: 0.7,
              delay: isGrid ? 0.15 + dist * 0.06 : 0,
              ease: EASE_IN_OUT,
            }}
          />
        ))}
      </div>

      {/* Linhas finas do grid que aparecem um instante antes de abrir */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,251,226,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,251,226,0.07) 1px, transparent 1px)',
          backgroundSize: `${100 / cols}% ${100 / rows}%`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isGrid ? [0, 1, 0] : 0 }}
        transition={{ duration: 0.6, times: [0, 0.35, 1], ease: 'easeOut' }}
      />

      {/* Assinatura */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center px-6"
        animate={
          isGrid
            ? { opacity: 0, scale: 0.96, filter: 'blur(4px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        <div className="flex flex-col items-center">
          <h1
            className="font-display leading-[0.9] tracking-[-0.025em] text-center whitespace-nowrap"
            style={{ fontSize: 'clamp(3rem, 11vw, 9rem)' }}
            aria-label="peagá criativo"
          >
            {WORD_1.split('').map((ch, i) => (
              <Letter key={`a${i}`} char={ch} index={i} />
            ))}
            <span className="inline-block w-[0.22em]" />
            {WORD_2.split('').map((ch, i) => (
              <Letter key={`b${i}`} char={ch} index={WORD_1.length + i} italic />
            ))}
          </h1>

          <motion.span
            className="block h-[2px] bg-[#ffc800] origin-left mt-4 sm:mt-6 rounded-full"
            style={{ width: 'clamp(120px, 34vw, 420px)' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: WRITE_END - 0.55, ease: EASE_IN_OUT }}
          />

          <motion.span
            className="mt-4 text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#fffbe2]/55"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: WRITE_END - 0.2, ease: EASE_OUT }}
          >
            Pedro Oliveira · Portfólio
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
}
