// The feature cards' art: tiny squares sampled from a drawing, twinkling, a light wave running along the drawing, and
// scattering from the pointer. One small canvas per card; it stops off screen and holds still for reduced motion.
export type Art = 'mark' | 'streams' | 'ripples' | 'check';

type Order = (x: number, y: number) => number;
type Ctx = CanvasRenderingContext2D;

const PALETTE = ['#2dd4bf', '#2dd4bf', '#4ade80', '#4ade80', '#5eead4', '#86efac', '#a7f3d0', '#ecfeff'];

const ARTS: Record<Art, (c: Ctx, w: number, h: number) => Order> = {
  mark(c, w, h) {
    const s = Math.min(w, h) / 64 * 0.78;
    c.save(); c.translate(w * 0.56 - 32 * s, h * 0.6 - 32 * s); c.scale(s, s);
    c.lineCap = 'round'; c.strokeStyle = '#fff'; c.fillStyle = '#fff';
    c.lineWidth = 10; c.beginPath(); c.arc(30.5, 32, 24, -0.92, 0.92, true); c.stroke();
    c.lineWidth = 7; c.beginPath(); c.moveTo(57, 18); c.lineTo(31, 32); c.moveTo(59, 32); c.lineTo(31, 32); c.moveTo(57, 46); c.lineTo(31, 32); c.stroke();
    c.beginPath(); c.arc(30, 32, 7, 0, Math.PI * 2); c.fill(); c.restore();
    return (x, y) => (x + y) / (w + h);
  },
  streams(c, w, h) {
    const end: [number, number] = [w * 0.74, h * 0.64];
    c.strokeStyle = '#fff'; c.lineCap = 'round';
    for (const [sx, sy] of [[w * 0.08, h * 0.34], [w * -0.02, h * 0.7], [w * 0.22, h * 1.02]] as const) {
      const at = (t: number): [number, number] => [sx + (end[0] - sx) * t + Math.sin(t * Math.PI) * 20, sy + (end[1] - sy) * t - Math.sin(t * Math.PI) * 30];
      for (let i = 0; i < 40; i += 1) {
        const [x1, y1] = at(i / 40);
        const [x2, y2] = at((i + 1) / 40);
        c.lineWidth = 22 * (1 - i / 40) + 5; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      }
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(end[0], end[1], 10, 0, Math.PI * 2); c.fill();
    return (x) => x / w;
  },
  ripples(c, w, h) {
    const centre: [number, number] = [w * 0.6, h * 0.64];
    c.strokeStyle = '#fff'; c.lineCap = 'round';
    [28, 56, 84, 112].forEach((radius, i) => { c.lineWidth = 8 - i; c.beginPath(); c.arc(centre[0], centre[1], radius, -2.6 + i * 0.2, 1.9 - i * 0.15); c.stroke(); });
    c.fillStyle = '#fff'; c.beginPath(); c.arc(centre[0], centre[1], 12, 0, Math.PI * 2); c.fill();
    return (x, y) => Math.hypot(x - centre[0], y - centre[1]) / 120;
  },
  check(c, w, h) {
    c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 24;
    c.beginPath(); c.moveTo(w * 0.3, h * 0.62); c.lineTo(w * 0.47, h * 0.79); c.lineTo(w * 0.85, h * 0.4); c.stroke();
    return (x) => x / w;
  },
};

interface Square { homeX: number; homeY: number; x: number; y: number; size: number; colour: string; brightness: number; phase: number; speed: number; order: number }

function sample(art: Art, w: number, h: number): Square[] {
  const mask = document.createElement('canvas');
  mask.width = w; mask.height = h;
  const c = mask.getContext('2d');
  if (c === null || w === 0 || h === 0) return [];
  const order = ARTS[art](c, w, h);
  const pixels = c.getImageData(0, 0, w, h).data;
  const squares: Square[] = [];
  for (let y = 0; y < h; y += 5) {
    for (let x = 0; x < w; x += 5) {
      const inside = (pixels[(y * w + x) * 4 + 3] ?? 0) > 0;
      if (!(inside ? Math.random() < 0.7 : Math.random() < 0.012)) continue;
      squares.push({
        homeX: x, homeY: y, x, y, size: Math.random() < 0.15 ? 3 : 2,
        colour: PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#2dd4bf',
        brightness: inside ? 0.6 + Math.random() * 0.4 : 0.3 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2, speed: 1 + Math.random() * 2.5, order: order(x, y),
      });
    }
  }
  return squares;
}

export function playArt(canvas: HTMLCanvasElement, art: Art): () => void {
  const context = canvas.getContext('2d');
  const card = canvas.parentElement;
  if (context === null || card === null) return () => undefined;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ratio = window.devicePixelRatio || 1;
  const pointer = { x: -999, y: -999 };
  let squares: Square[] = [];
  let width = 0;
  let height = 0;
  let visible = true;
  let frame = 0;
  const build = () => {
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    squares = sample(art, Math.round(width), Math.round(height));
  };
  const draw = (time: number) => {
    const seconds = time / 1000;
    context.clearRect(0, 0, width, height);
    for (const square of squares) {
      const dx = square.homeX - pointer.x;
      const dy = square.homeY - pointer.y;
      const distance = Math.hypot(dx, dy);
      const push = distance < 60 ? (60 - distance) * 0.7 : 0;
      square.x += (square.homeX + (distance ? dx / distance : 0) * push - square.x) * 0.12;
      square.y += (square.homeY + (distance ? dy / distance : 0) * push - square.y) * 0.12;
      const twinkle = still ? 1 : 0.7 + 0.3 * Math.sin(seconds * square.speed + square.phase);
      const wave = still ? 1 : 0.75 + 0.25 * Math.sin(seconds * 2.2 - square.order * 14);
      context.globalAlpha = Math.min(1, square.brightness * twinkle * wave * 1.3);
      context.fillStyle = square.colour;
      context.fillRect(square.x, square.y, square.size, square.size);
    }
    context.globalAlpha = 1;
    if (!still && visible) frame = requestAnimationFrame(draw);
  };
  const onMove = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left; pointer.y = event.clientY - box.top;
    if (still) requestAnimationFrame(draw);
  };
  const onLeave = () => { pointer.x = -999; pointer.y = -999; if (still) requestAnimationFrame(draw); };
  build();
  frame = requestAnimationFrame(draw);
  card.addEventListener('pointermove', onMove);
  card.addEventListener('pointerleave', onLeave);
  const screenWatcher = new IntersectionObserver(([entry]) => {
    const wasVisible = visible;
    visible = entry?.isIntersecting ?? true;
    if (visible && !wasVisible && !still) frame = requestAnimationFrame(draw);
  });
  screenWatcher.observe(canvas);
  const sizeWatcher = new ResizeObserver(() => { build(); requestAnimationFrame(draw); });
  sizeWatcher.observe(canvas);
  return () => {
    cancelAnimationFrame(frame);
    screenWatcher.disconnect(); sizeWatcher.disconnect();
    card.removeEventListener('pointermove', onMove); card.removeEventListener('pointerleave', onLeave);
  };
}
