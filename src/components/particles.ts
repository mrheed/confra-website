// The feature cards' art: tiny squares sampled from a drawing, twinkling, a light wave running along the drawing, and
// scattering from the pointer. One small canvas per card; it stops off screen and holds still for reduced motion.
export type Art = 'mark' | 'streams' | 'ripples' | 'check';

type Order = (x: number, y: number) => number;
type Ctx = CanvasRenderingContext2D;

// Light teals up to white, so each drawing reads as lit; the darker teal is doubled so a few bright squares sparkle.
const PALETTE = ['#2dd4bf', '#2dd4bf', '#5eead4', '#99f6e4', '#ccfbf1', '#ffffff'];

// Each drawing fills a w x h box, whole and centred with room to spare, so no card's picture runs off its edges.
const ARTS: Record<Art, (c: Ctx, w: number, h: number) => Order> = {
  mark(c, w, h) {
    const s = Math.min(w, h) / 64 * 0.86;
    c.save(); c.translate(w / 2 - 32 * s, h / 2 - 32 * s); c.scale(s, s);
    c.lineCap = 'round'; c.strokeStyle = '#fff'; c.fillStyle = '#fff';
    c.lineWidth = 9; c.beginPath(); c.arc(30.5, 32, 24, -0.92, 0.92, true); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(57, 18); c.lineTo(31, 32); c.moveTo(59, 32); c.lineTo(31, 32); c.moveTo(57, 46); c.lineTo(31, 32); c.stroke();
    c.beginPath(); c.arc(30, 32, 7, 0, Math.PI * 2); c.fill(); c.restore();
    return (x, y) => (x + y) / (w + h);
  },
  streams(c, w, h) {
    const end: [number, number] = [w * 0.78, h * 0.5];
    c.strokeStyle = '#fff'; c.lineCap = 'round';
    for (const startY of [0.18, 0.5, 0.82]) {
      const sx = w * 0.12;
      const sy = h * startY;
      const at = (t: number): [number, number] => [sx + (end[0] - sx) * t, sy + (end[1] - sy) * (t * t * (3 - 2 * t))];
      for (let i = 0; i < 40; i += 1) {
        const [x1, y1] = at(i / 40);
        const [x2, y2] = at((i + 1) / 40);
        c.lineWidth = 14 * (1 - i / 40) + 5; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      }
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(end[0], end[1], 11, 0, Math.PI * 2); c.fill();
    return (x) => x / w;
  },
  ripples(c, w, h) {
    const centre: [number, number] = [w / 2, h / 2];
    const step = Math.min(w, h) * 0.12;
    c.strokeStyle = '#fff'; c.lineCap = 'round';
    [1, 2, 3].forEach((ring, i) => { c.lineWidth = 7 - i * 1.5; c.beginPath(); c.arc(centre[0], centre[1], step * ring + 8, -2.5 + i * 0.25, 1.9 - i * 0.2); c.stroke(); });
    c.fillStyle = '#fff'; c.beginPath(); c.arc(centre[0], centre[1], 11, 0, Math.PI * 2); c.fill();
    return (x, y) => Math.hypot(x - centre[0], y - centre[1]) / (step * 4);
  },
  check(c, w, h) {
    const size = Math.min(w, h) * 0.62;
    const left = w / 2 - size / 2;
    const top = h / 2 - size * 0.36;
    c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 20;
    c.beginPath(); c.moveTo(left, top + size * 0.4); c.lineTo(left + size * 0.36, top + size * 0.74); c.lineTo(left + size, top); c.stroke();
    return (x) => x / w;
  },
};

// The picture's share of its canvas, from the bottom: on a card the words keep the top; alone, it fills its box.
const ART_SHARE = 0.56;

interface Square { homeX: number; homeY: number; x: number; y: number; size: number; colour: string; brightness: number; phase: number; speed: number; order: number }

function sample(art: Art, w: number, cardHeight: number, share: number): Square[] {
  const h = Math.round(cardHeight * share);
  const top = cardHeight - h;
  const mask = document.createElement('canvas');
  mask.width = w; mask.height = h;
  const c = mask.getContext('2d');
  if (c === null || w === 0 || h === 0) return [];
  const order = ARTS[art](c, w, h);
  const pixels = c.getImageData(0, 0, w, h).data;
  const squares: Square[] = [];
  for (let y = 0; y < h; y += 4) {
    for (let x = 0; x < w; x += 4) {
      const inside = (pixels[(y * w + x) * 4 + 3] ?? 0) > 0;
      if (!(inside ? Math.random() < 0.82 : Math.random() < 0.006)) continue;
      squares.push({
        homeX: x, homeY: y + top, x, y: y + top, size: Math.random() < 0.2 ? 3 : 2,
        colour: PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? '#2dd4bf',
        brightness: inside ? 0.78 + Math.random() * 0.22 : 0.25 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2, speed: 1 + Math.random() * 2.5, order: order(x, y),
      });
    }
  }
  return squares;
}

export function playArt(canvas: HTMLCanvasElement, art: Art, share = ART_SHARE): () => void {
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
    squares = sample(art, Math.round(width), Math.round(height), share);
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
