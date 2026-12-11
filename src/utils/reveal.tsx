import type { ReactNode } from 'react';
import { motion } from 'motion/react';

/**
 * Animação de "abrir a pasta".
 *
 * Um painel de cor sólida cresce do retângulo da pasta clicada até a tela cheia
 * usando só transform (translate + scale), que roda na GPU sem redesenhar nada.
 * O conteúdo entra com um fade logo depois, quando o painel já cobriu a tela.
 * Ao fechar: o conteúdo some e o painel volta para dentro da pasta.
 */
export interface OriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const OPEN_S = 0.6;
const CLOSE_S = 0.45;

export function rectFromElement(el: Element | null): OriginRect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { top: r.top, left: r.left, width: r.width, height: r.height };
}

/** Atraso para o conteúdo entrar depois que a "pasta" abriu. */
export const CONTENT_DELAY = 0.3;

function panelMotion(rect: OriginRect | null | undefined) {
  if (!rect || typeof window === 'undefined') {
    return {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.98, transition: { duration: 0.3, ease: EASE_IN_OUT } },
      transition: { duration: 0.4, ease: EASE_IN_OUT },
    };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const sx = Math.max(0.05, rect.width / vw);
  const sy = Math.max(0.05, rect.height / vh);
  // raio compensado pela escala para parecer 18px de verdade no começo
  const from = {
    x: rect.left,
    y: rect.top,
    scaleX: sx,
    scaleY: sy,
    borderRadius: `${18 / sx}px / ${18 / sy}px`,
    opacity: 1,
  };
  return {
    initial: from,
    animate: { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: '0px / 0px', opacity: 1 },
    exit: {
      ...from,
      opacity: [1, 1, 0],
      transition: { duration: CLOSE_S, ease: EASE_IN_OUT, delay: 0.08 },
    },
    transition: { duration: OPEN_S, ease: EASE_IN_OUT },
  };
}

interface RevealShellProps {
  originRect?: OriginRect | null;
  /** Cor do painel que cresce (deve ser a cor de fundo da tela). */
  panelColor: string;
  className?: string;
  children: ReactNode;
  [aria: `aria-${string}`]: string | boolean | undefined;
  role?: string;
  'data-testid'?: string;
}

export function RevealShell({
  originRect,
  panelColor,
  className = '',
  children,
  ...rest
}: RevealShellProps) {
  const hasRect = Boolean(originRect);
  return (
    <motion.div
      {...rest}
      className="fixed inset-0 z-40"
      // mantém o nó montado até o painel terminar de fechar
      exit={{ opacity: 1, transition: { duration: CLOSE_S + 0.1 } }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
        style={{ backgroundColor: panelColor, transformOrigin: '0 0' }}
        {...panelMotion(originRect)}
      />
      <motion.div
        className={`relative h-full ${className}`}
        initial={{ opacity: 0, y: 14 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: EASE_OUT, delay: hasRect ? OPEN_S * 0.62 : 0.1 },
        }}
        exit={{ opacity: 0, transition: { duration: 0.14 } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
