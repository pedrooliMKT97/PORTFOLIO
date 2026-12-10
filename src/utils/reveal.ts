/**
 * Animação de "abrir a pasta": a tela cheia nasce do retângulo do elemento
 * clicado (clip-path) e, ao fechar, volta para dentro dele.
 */
export interface OriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const FULL = 'inset(0px 0px 0px 0px round 0px)';

export function rectFromElement(el: Element | null): OriginRect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { top: r.top, left: r.left, width: r.width, height: r.height };
}

export function revealFrom(rect: OriginRect | null | undefined) {
  if (!rect || typeof window === 'undefined') {
    return {
      initial: { opacity: 0, scale: 0.97, clipPath: FULL },
      animate: { opacity: 1, scale: 1, clipPath: FULL },
      exit: { opacity: 0, scale: 0.98, transition: { duration: 0.3, ease: EASE_IN_OUT } },
      transition: { duration: 0.45, ease: EASE_IN_OUT },
    };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const from = `inset(${rect.top}px ${Math.max(0, vw - rect.left - rect.width)}px ${Math.max(
    0,
    vh - rect.top - rect.height
  )}px ${rect.left}px round 18px)`;

  return {
    initial: { clipPath: from, opacity: 1 },
    animate: { clipPath: FULL, opacity: 1 },
    exit: {
      clipPath: from,
      opacity: [1, 1, 0],
      transition: { duration: 0.55, ease: EASE_IN_OUT },
    },
    transition: { duration: 0.75, ease: EASE_IN_OUT },
  };
}

/** Atraso para o conteúdo entrar depois que a "pasta" abriu. */
export const CONTENT_DELAY = 0.35;
