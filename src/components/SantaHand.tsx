import { useEffect, useRef } from 'react';

/**
 * Mão do Papai Noel que segue o mouse (só desktop).
 *
 * - O braço (manga vermelha) sai de baixo da tela e estica até o ponteiro.
 * - A ponta do dedo fica exatamente no mouse; o ombro acompanha devagar, então o
 *   braço inclina quando o mouse anda rápido.
 * - Sobre algo clicável a mão aponta; no clique ela aperta e solta "neve".
 * - Mouse parado por um tempo (ou fora da janela) → o braço desce e sai da frente.
 *
 * Desempenho: um único requestAnimationFrame que escreve só `transform` em 2
 * elementos (nada de React state por quadro) e dorme quando a mão para.
 */

// Desenho em unidades do viewBox; na tela cada unidade vale 1.25px.
const UNIT = 1.25;
// Centro do punho em relação à ponta do dedo indicador (0,0)
const WRIST_X = -9 * UNIT;
const WRIST_Y = 82 * UNIT;
const HAND_LEN = WRIST_Y;
const ARM_BASE = 100; // altura base do braço antes do scaleY
const IDLE_MS = 2600;
const CLICKABLE = 'a, button, [role="button"], input, textarea, select, label, summary';

// ---------- Desenho da luva ----------
// Cada dedo é uma "cápsula" (linha grossa com ponta redonda). Contorno = mesma
// linha um pouco mais grossa na cor escura, desenhada antes. Assim os dedos
// ficam roliços e o contorno sai limpo, sem emendas.

const INK = '#3a1014';
const GLOVE = '#fdfaf3';
const SHADE = '#ebe3d2';
const CREASE = '#d8cdb6';
const OUT = 2.3; // espessura do contorno

type Finger = { d: string; w: number };
interface Pose {
  palm: string;
  /** dedos atrás da palma (formam a silhueta junto com ela) */
  back: Finger[];
  /** dedos na frente da palma (dobrados / polegar cruzado), cada um com contorno próprio */
  front: Finger[];
}

// Mão direita com a palma virada pra frente: polegar do lado direito.
const OPEN: Pose = {
  palm: 'M-35 46 C-36 35 -30 30 -21 30 L6 30 C14 30 18 36 18 45 L17 60 C16 71 9 77 -1 77 L-20 77 C-29 77 -35 70 -35 62 Z',
  back: [
    { d: 'M-32 47 L-38.5 23', w: 9.5 }, // mínimo
    { d: 'M-22 41 L-25.5 8.5', w: 10.5 }, // anelar
    { d: 'M-9.5 39 L-12 2.5', w: 11 }, // médio
    { d: 'M4 40 L0 5.5', w: 11 }, // indicador (ponta = mouse)
    { d: 'M10 63 Q19 55 24.5 38', w: 11.5 }, // polegar
  ],
  front: [],
};

const POINT: Pose = {
  palm: 'M-32 42 C-33 32 -27 28 -18 28 L6 28 C14 28 18 34 18 43 L17 60 C16 71 9 77 -1 77 L-19 77 C-28 77 -32 70 -32 62 Z',
  back: [{ d: 'M4.5 40 L0.5 6', w: 12 }], // indicador esticado, na lateral do punho
  front: [
    { d: 'M-29 39.5 L-29 47', w: 9 }, // mínimo dobrado
    { d: 'M-19.5 35 L-19.8 45.5', w: 10.5 }, // anelar dobrado
    { d: 'M-8.5 34 L-8.8 45', w: 11 }, // médio dobrado
    { d: 'M15 67 Q7 55.5 -10 52.5', w: 11.5 }, // polegar cruzando na frente
  ],
};

function Capsule({ d, w, fill = GLOVE }: Finger & { fill?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + OUT * 2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Glove({ pose, clipId }: { pose: Pose; clipId: string }) {
  return (
    <>
      {/* contorno da silhueta (palma + dedos de trás) */}
      {pose.back.map((f, i) => (
        <path key={`o${i}`} d={f.d} fill="none" stroke={INK} strokeWidth={f.w + OUT * 2} strokeLinecap="round" />
      ))}
      <path d={pose.palm} fill={INK} stroke={INK} strokeWidth={OUT * 2} strokeLinejoin="round" />

      {/* preenchimento */}
      {pose.back.map((f, i) => (
        <path key={`f${i}`} d={f.d} fill="none" stroke={GLOVE} strokeWidth={f.w} strokeLinecap="round" />
      ))}
      <path d={pose.palm} fill={GLOVE} />

      {/* sombra suave na base da palma */}
      <g clipPath={`url(#${clipId})`}>
        <ellipse cx="6" cy="80" rx="30" ry="17" fill={SHADE} />
      </g>

      {/* brilho na ponta dos dedos de trás */}
      {pose.back.map((f, i) => {
        const m = /L(-?[\d.]+) (-?[\d.]+)$/.exec(f.d);
        if (!m) return null;
        const x = Number(m[1]);
        const y = Number(m[2]);
        return (
          <path
            key={`h${i}`}
            d={`M${x - f.w * 0.18} ${y + 1.5} l0 ${f.w * 0.45}`}
            stroke="#ffffff"
            strokeWidth={f.w * 0.22}
            strokeLinecap="round"
          />
        );
      })}

      {pose.front.map((f, i) => (
        <Capsule key={`c${i}`} {...f} />
      ))}
    </>
  );
}

export default function SantaHand() {
  const armRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<SVGSVGElement>(null);
  const snowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const arm = armRef.current;
    const hand = handRef.current;
    const snow = snowRef.current;
    if (!arm || !hand || !snow) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const mouse = { x: vw / 2, y: vh + 200 };
    const tip = { x: vw / 2, y: vh + 200 }; // ponta do dedo (suavizada)
    const shoulder = { x: vw / 2, y: vh + 70 };
    let lastMove = 0;
    let outside = true;
    let raf = 0;
    let idleTimer = 0;
    let last = performance.now();

    const hiddenY = () => vh + HAND_LEN + 120;

    const frame = (now: number) => {
      const dt = Math.min(48, now - last) / 16.667; // em "quadros de 60fps"
      last = now;

      const retract = outside || now - lastMove > IDLE_MS;
      const tx = mouse.x;
      const ty = retract ? hiddenY() : mouse.y;

      // mão rápida quando segue o mouse; mais macia quando desce/volta
      const kTip = 1 - Math.pow(1 - (retract ? 0.09 : 0.42), dt);
      tip.x += (tx - tip.x) * kTip;
      tip.y += (ty - tip.y) * kTip;

      // ombro segue o mouse no eixo X com atraso → braço inclina
      const sxTarget = vw / 2 + (tx - vw / 2) * 0.72;
      const kSh = 1 - Math.pow(1 - 0.075, dt);
      shoulder.x += (sxTarget - shoulder.x) * kSh;
      shoulder.y = vh + 70;

      const angle = Math.atan2(tip.x - shoulder.x, shoulder.y - tip.y); // 0 = pra cima

      // punho = ponta do dedo + deslocamento do desenho, girado junto com a mão
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const wx = tip.x + WRIST_X * cos - WRIST_Y * sin;
      const wy = tip.y + WRIST_X * sin + WRIST_Y * cos;
      const ax = wx - shoulder.x;
      const ay = wy - shoulder.y;
      const len = Math.max(0, Math.hypot(ax, ay));
      const armAngle = Math.atan2(ax, -ay);

      const thin = Math.min(1.04, Math.max(0.9, 1.06 - len / 3200)); // estica = afina
      arm.style.transform = `translate3d(${shoulder.x}px, ${shoulder.y}px, 0) rotate(${armAngle}rad) scale(${thin}, ${
        len / ARM_BASE
      })`;
      hand.style.transform = `translate3d(${tip.x}px, ${tip.y}px, 0) rotate(${angle}rad)`;

      const settled =
        Math.abs(tx - tip.x) < 0.15 &&
        Math.abs(ty - tip.y) < 0.15 &&
        Math.abs(sxTarget - shoulder.x) < 0.15;

      // ainda precisa animar a descida depois do tempo ocioso
      const waitingIdle = !retract && !outside;
      if (!settled) {
        raf = requestAnimationFrame(frame);
      } else if (waitingIdle) {
        raf = 0;
        idleTimer = window.setTimeout(wake, Math.max(0, IDLE_MS - (now - lastMove)) + 20);
      } else {
        raf = 0;
      }
    };

    const wake = () => {
      window.clearTimeout(idleTimer);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (outside) {
        // volta de baixo, na direção do mouse
        tip.x = e.clientX;
        shoulder.x = vw / 2 + (e.clientX - vw / 2) * 0.72;
      }
      outside = false;
      lastMove = performance.now();
      wake();
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      hand.classList.toggle('is-pointing', Boolean(t && t.closest?.(CLICKABLE)));
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      hand.classList.add('is-pressed');
      burst(e.clientX, e.clientY);
    };
    const onUp = () => hand.classList.remove('is-pressed');

    const onLeave = () => {
      outside = true;
      wake();
    };

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      wake();
    };

    const flakes = Array.from(snow.children) as HTMLElement[];
    const burst = (x: number, y: number) => {
      flakes.forEach((el, i) => {
        const a = (i / flakes.length) * Math.PI * 2 + Math.random() * 0.6;
        const r = 26 + Math.random() * 26;
        const fx = Math.cos(a) * r;
        const fy = Math.sin(a) * r - 10;
        el.animate(
          [
            { transform: `translate3d(${x}px, ${y}px, 0) scale(1)`, opacity: 1 },
            { transform: `translate3d(${x + fx}px, ${y + fy + 18}px, 0) scale(0.2)`, opacity: 0 },
          ],
          { duration: 650 + Math.random() * 250, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('blur', onLeave);
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize, { passive: true });

    // posição inicial (escondida embaixo)
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onLeave);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="santa-layer" aria-hidden="true">
      <div ref={armRef} className="santa-arm" />

      <svg
        ref={handRef}
        className="santa-hand"
        width="125"
        height="140"
        viewBox="-50 -8 100 112"
        focusable="false"
      >
        <defs>
          <clipPath id="santa-palm-open">
            <path d={OPEN.palm} />
          </clipPath>
          <clipPath id="santa-palm-point">
            <path d={POINT.palm} />
          </clipPath>
          <g id="santa-fur">
            <rect x="-38" y="72" width="58" height="21" rx="10.5" />
            <circle cx="-33" cy="74" r="6.6" />
            <circle cx="-21.5" cy="71.5" r="7" />
            <circle cx="-9" cy="70.8" r="7" />
            <circle cx="3.5" cy="71.5" r="7" />
            <circle cx="15" cy="74" r="6.6" />
            <circle cx="-32.5" cy="91" r="6.4" />
            <circle cx="-21" cy="93.5" r="6.8" />
            <circle cx="-9" cy="94.2" r="6.8" />
            <circle cx="3" cy="93.5" r="6.8" />
            <circle cx="14.5" cy="91" r="6.4" />
          </g>
        </defs>

        <g className="santa-hand-inner">
          {/* Mão aberta (padrão): palma pra frente, dedos abertos; o mouse fica na ponta do indicador */}
          <g className="pose-open">
            <Glove pose={OPEN} clipId="santa-palm-open" />
            <path
              d="M-25 50 Q-10 58 8 47 M-22 61 Q-14 64 -6 62"
              fill="none"
              stroke={CREASE}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* Apontando (sobre links e botões): indicador na lateral, junto do polegar, como 👆 */}
          <g className="pose-point">
            <Glove pose={POINT} clipId="santa-palm-point" />
          </g>

          {/* Punho de pelúcia (contorno + preenchimento = borda fofinha) */}
          <use href="#santa-fur" fill={INK} stroke={INK} strokeWidth="4.6" />
          <use href="#santa-fur" fill="#fffdf6" />
          <path
            d="M-30 80 q4 -3 8 0 M-14 84 q4 -3 8 0 M2 80 q4 -3 8 0 M-22 89 q3 -2 6 0 M-2 90 q3 -2 6 0"
            fill="none"
            stroke="#e4dccb"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div ref={snowRef} className="santa-snow">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className={i % 4 === 3 ? 'is-red' : ''} />
        ))}
      </div>
    </div>
  );
}
