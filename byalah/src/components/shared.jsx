const springGentle = { type: 'spring', stiffness: 260, damping: 26 };
const springBouncy = { type: 'spring', stiffness: 320, damping: 18 };
const springSnap = { type: 'spring', stiffness: 420, damping: 28 };
const easeOutExpo = [0.16, 1, 0.3, 1];

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 24 } },
};

function PageShell({ children, className = '', style }) {
  return (
    <motion.div className={'byalah-shell ' + className} style={style} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: easeOutExpo }}>
      {children}
    </motion.div>
  );
}

function StaggerList({ children, delay = 0, style, className }) {
  return (
    <motion.div className={className} style={style} initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}>
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className = '', style, onClick, tap = true }) {
  return (
    <motion.div className={className} style={style} onClick={onClick} variants={staggerItem} whileTap={tap ? { scale: 0.97 } : undefined} transition={springSnap}>
      {children}
    </motion.div>
  );
}

// === Animated number that smoothly ticks to the target value ===
function AnimatedNumber({ value = 0, duration = 0.9, className, style }) {
  const spring = useSpring(0, { stiffness: 140, damping: 24, mass: 1 });
  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => { spring.set(value); }, [value, spring]);
  useMotionValueEvent(spring, 'change', (v) => { setDisplay(Math.round(v)); });
  return <motion.span className={className} style={style}>{display}</motion.span>;
}

// === Thin scroll progress indicator bar (use inside a container with useScroll) ===
function ScrollProgress({ color = 'linear-gradient(90deg,#F25D3D,#F5B84A)', height = 3, top = 0 }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, mass: 0.5 });
  return (
    <motion.div style={{ position: 'fixed', top, left: 0, right: 0, height, background: color, transformOrigin: '0% 50%', scaleX, zIndex: 300, boxShadow: '0 0 12px rgba(255,46,147,0.5)' }} />
  );
}

// === Reveals text word-by-word with a bouncy entrance ===
function WordReveal({ text = '', className, style, delay = 0, stagger = 0.08 }) {
  const words = String(text).split(' ');
  return (
    <motion.span className={className} style={{ display: 'inline-block', ...style }} initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {words.map((w, i) => (
        <motion.span key={i} style={{ display: 'inline-block', marginRight: '0.28em' }} variants={{ hidden: { opacity: 0, y: 24, filter: 'blur(8px)', rotateX: -40 }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', rotateX: 0, transition: { type: 'spring', stiffness: 240, damping: 22 } } }}>{w}</motion.span>
      ))}
    </motion.span>
  );
}

// === 3D tilt card that reacts to pointer position ===
function TiltCard({ children, className, style, max = 10, scale = 1.02, onClick }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const ry = useSpring(rotateX, { stiffness: 200, damping: 18, mass: 0.4 });
  const rx = useSpring(rotateY, { stiffness: 200, damping: 18, mass: 0.4 });
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((px - 0.5) * 2 * max);
    rotateY.set(-((py - 0.5) * 2 * max));
  };
  const onLeave = () => { rotateX.set(0); rotateY.set(0); };
  return (
    <motion.div className={className} style={{ ...style, perspective: 900, rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} whileHover={{ scale }} whileTap={{ scale: 0.98 }} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      {children}
    </motion.div>
  );
}

// === Magnetic button (cursor attraction on desktop) ===
function MagneticButton({ children, strength = 0.35, className, style, onClick, disabled }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18 });
  const sy = useSpring(y, { stiffness: 240, damping: 18 });
  const onMove = (e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.button className={className} style={{ ...style, x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={reset} onClick={onClick} disabled={disabled} whileTap={{ scale: 0.93 }} transition={springSnap}>
      {children}
    </motion.button>
  );
}

// === Twinkling starfield (lightweight, GPU-friendly) ===
function Stars({ count = 24, opacity = 0.85 }) {
  const stars = React.useMemo(() => Array.from({ length: count }).map((_, i) => ({
    top: ((i * 37) % 100),
    left: ((i * 53) % 100),
    size: 1 + (i % 3),
    dur: 1.8 + ((i * 7) % 10) * 0.25,
    delay: (i * 0.17) % 3,
  })), [count]);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden', opacity, willChange: 'transform' }}>
      {stars.map((s, i) => (
        <motion.div key={i} style={{ position: 'absolute', top: s.top + '%', left: s.left + '%', width: s.size, height: s.size, borderRadius: '50%', background: '#FFF', transform: 'translate3d(0,0,0)', willChange: 'opacity' }} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: s.dur, repeat: Infinity, ease: 'easeInOut', delay: s.delay }} />
      ))}
    </div>
  );
}

// === Shooting stars with parabolic arc (ease-out on x, ease-in on y) ===
function MeteorShower({ count = 5, color = '#FF7F5E' }) {
  const meteors = React.useMemo(() => Array.from({ length: count }).map((_, i) => ({
    startTop: ((i * 13) % 35) - 5,
    startLeft: 60 + ((i * 19) % 40),
    length: 140 + ((i * 21) % 80),
    angle: 150 + ((i * 7) % 25),
    dur: 2.6 + ((i * 3) % 4) * 0.35,
    delay: (i * 1.6) % 8,
    repeatDelay: 4 + (i % 4) * 1.5,
  })), [count]);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {meteors.map((m, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            top: m.startTop + '%',
            left: m.startLeft + '%',
            width: m.length,
            height: 2,
            background: 'linear-gradient(90deg, transparent 0%, ' + color + ' 70%, #FFF 100%)',
            borderRadius: 2,
            transform: 'rotate(' + m.angle + 'deg) translate3d(0,0,0)',
            transformOrigin: 'right center',
            boxShadow: '0 0 10px ' + color,
            willChange: 'transform, opacity',
          }}
          animate={{
            x: [0, -350, -700],
            y: [0, 180, 520],
            opacity: [0, 1, 0],
          }}
          transition={{
            x: { duration: m.dur, ease: 'easeOut', repeat: Infinity, delay: m.delay, repeatDelay: m.repeatDelay },
            y: { duration: m.dur, ease: 'easeIn', repeat: Infinity, delay: m.delay, repeatDelay: m.repeatDelay },
            opacity: { duration: m.dur, times: [0, 0.25, 1], repeat: Infinity, delay: m.delay, repeatDelay: m.repeatDelay },
          }}
        />
      ))}
    </div>
  );
}

// === Big slow rotating conic light rays (no blur filter for perf) ===
function LightRays({ opacity = 0.3 }) {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden', opacity }}>
      <motion.div style={{ position: 'absolute', top: '50%', left: '50%', width: 1200, height: 1200, marginLeft: -600, marginTop: -600, background: 'conic-gradient(from 0deg, transparent 0deg, rgba(255,46,147,0.3) 25deg, transparent 70deg, transparent 130deg, rgba(0,245,255,0.25) 160deg, transparent 210deg, transparent 270deg, rgba(157,78,221,0.3) 300deg, transparent 350deg)', mixBlendMode: 'screen', transform: 'translate3d(0,0,0)', willChange: 'transform' }} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} />
    </div>
  );
}

// === Floating glowing orbs (no blur filter - pure radial gradient for GPU) ===
function FloatingOrbs({ count = 3 }) {
  const orbs = React.useMemo(() => {
    const palette = [
      'radial-gradient(circle, rgba(255,46,147,0.55) 0%, rgba(255,46,147,0) 65%)',
      'radial-gradient(circle, rgba(0,245,255,0.45) 0%, rgba(0,245,255,0) 65%)',
      'radial-gradient(circle, rgba(157,78,221,0.55) 0%, rgba(157,78,221,0) 65%)',
      'radial-gradient(circle, rgba(255,107,203,0.45) 0%, rgba(255,107,203,0) 65%)',
    ];
    return Array.from({ length: count }).map((_, i) => ({
      top: ((i * 37) % 80) + 10,
      left: ((i * 59) % 80) + 10,
      size: 140 + ((i * 13) % 120),
      bg: palette[i % palette.length],
      dur: 14 + (i % 3) * 4,
      dx: (i % 2 ? 1 : -1) * (40 + (i * 7) % 30),
      dy: (i % 3 ? 1 : -1) * (25 + (i * 11) % 30),
    }));
  }, [count]);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {orbs.map((o, i) => (
        <motion.div key={i} style={{ position: 'absolute', top: o.top + '%', left: o.left + '%', width: o.size, height: o.size, borderRadius: '50%', background: o.bg, transform: 'translate3d(0,0,0)', willChange: 'transform' }} animate={{ x: [0, o.dx, 0], y: [0, o.dy, 0] }} transition={{ duration: o.dur, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
    </div>
  );
}

// === Pulsing concentric rings ===
function PulseRings({ x = '50%', y = '50%', color = '#F25D3D', count = 4 }) {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div key={i} style={{ position: 'absolute', top: y, left: x, width: 200, height: 200, marginLeft: -100, marginTop: -100, borderRadius: '50%', border: '2px solid ' + color, boxShadow: '0 0 40px ' + color }} initial={{ scale: 0, opacity: 0.55 }} animate={{ scale: [0, 4.5], opacity: [0.55, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeOut', delay: i * 1.25 }} />
      ))}
    </div>
  );
}

// === Aurora ribbons (opacity 0.35 gradient, no heavy blur filter) ===
function AuroraRibbons({ opacity = 0.35 }) {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden', opacity }}>
      <motion.div style={{ position: 'absolute', top: '22%', left: '-30%', width: '160%', height: 220, background: 'linear-gradient(90deg, transparent 0%, rgba(255,46,147,0.4) 25%, rgba(157,78,221,0.45) 50%, rgba(0,245,255,0.4) 75%, transparent 100%)', transform: 'skewY(-4deg) translate3d(0,0,0)', willChange: 'transform', borderRadius: '50%' }} animate={{ x: ['0%', '6%', '0%'] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div style={{ position: 'absolute', top: '58%', left: '-30%', width: '160%', height: 180, background: 'linear-gradient(90deg, transparent 0%, rgba(0,245,255,0.4) 30%, rgba(157,78,221,0.4) 55%, rgba(255,107,203,0.4) 80%, transparent 100%)', transform: 'skewY(3deg) translate3d(0,0,0)', willChange: 'transform', borderRadius: '50%' }} animate={{ x: ['0%', '-7%', '0%'] }} transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }} />
    </div>
  );
}

// === Party balloons floating from the bottom with string, knot, 3D shading ===
function Balloons({ count = 12 }) {
  const balloons = React.useMemo(() => {
    const palette = [
      { base: '#F25D3D', dark: '#7E2516', light: '#FFE4DA' },
      { base: '#F5B84A', dark: '#7E2516', light: '#FFF3B8' },
      { base: '#FF7F5E', dark: '#7E2516', light: '#FFD4C2' },
      { base: '#E89BA8', dark: '#7B3F6B', light: '#FFE4DA' },
      { base: '#7B3F6B', dark: '#4A160D', light: '#E89BA8' },
      { base: '#BEFF00', dark: '#5A8A00', light: '#E8FFA0' },
      { base: '#8EC8B8', dark: '#5A3A31', light: '#FFD4C2' },
    ];
    const shapes = [
      // Round balloon
      { rx: '50% 50% 48% 48%', ratio: 1.15, knot: true },
      // Classic egg balloon
      { rx: '52% 48% 45% 45% / 55% 55% 45% 45%', ratio: 1.25, knot: true },
      // Tall balloon
      { rx: '50% 50% 46% 46%', ratio: 1.35, knot: true },
      // Wide balloon
      { rx: '50% 50% 45% 45%', ratio: 1.05, knot: true },
      // Heart
      { rx: '50% 50% 50% 50% / 60% 60% 40% 40%', ratio: 1.1, knot: false, shape: 'heart' },
    ];
    return Array.from({ length: count }).map((_, i) => {
      const c = palette[i % palette.length];
      const s = shapes[i % shapes.length];
      return {
        color: c,
        shape: s,
        size: 44 + ((i * 13) % 36),
        left: ((i * 19) % 88) + 6,
        dur: 11 + ((i * 7) % 8),
        delay: (i * 1.1) % 10,
        swayAmount: 16 + ((i * 11) % 20),
        rotate: ((i * 13) % 18) - 9,
      };
    });
  }, [count]);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 4, overflow: 'hidden' }}>
      {balloons.map((b, i) => {
        const stringLen = 55 + ((i * 7) % 25);
        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              bottom: -140,
              left: b.left + '%',
              width: b.size,
              willChange: 'transform',
              transform: 'translate3d(0,0,0)',
            }}
            animate={{
              y: [0, -window.innerHeight - 240],
              x: [0, b.swayAmount, -b.swayAmount * 0.7, b.swayAmount * 0.5, 0],
              rotate: [b.rotate, -b.rotate, b.rotate * 0.5, b.rotate],
            }}
            transition={{
              y: { duration: b.dur, repeat: Infinity, ease: 'linear', delay: b.delay },
              x: { duration: b.dur * 0.45, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
              rotate: { duration: b.dur * 0.6, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
            }}
          >
            {/* Balloon body with 3D shading */}
            <div
              style={{
                width: b.size,
                height: b.size * b.shape.ratio,
                borderRadius: b.shape.rx,
                background: 'radial-gradient(circle at 30% 25%, ' + b.color.light + ' 0%, ' + b.color.base + ' 45%, ' + b.color.dark + ' 100%)',
                boxShadow: 'inset -5px -10px 18px ' + b.color.dark + 'AA, 0 6px 22px ' + b.color.base + '55',
                position: 'relative',
                transform: b.shape.shape === 'heart' ? 'rotate(-45deg)' : 'none',
              }}
            >
              {/* Shine highlight */}
              <div
                style={{
                  position: 'absolute',
                  top: '15%',
                  left: '22%',
                  width: '22%',
                  height: '28%',
                  borderRadius: '50%',
                  background: 'radial-gradient(ellipse at 40% 40%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.2) 45%, transparent 75%)',
                }}
              />
              {/* Second smaller highlight */}
              <div
                style={{
                  position: 'absolute',
                  top: '26%',
                  left: '52%',
                  width: '8%',
                  height: '10%',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.6)',
                }}
              />
              {/* Knot at the bottom */}
              {b.shape.knot && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: -4,
                    left: '50%',
                    width: 8,
                    height: 6,
                    marginLeft: -4,
                    background: b.color.dark,
                    clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
                  }}
                />
              )}
            </div>
            {/* String dangling below */}
            <svg
              width={stringLen + 20}
              height={stringLen}
              style={{ position: 'absolute', top: b.size * b.shape.ratio, left: b.size / 2 - (stringLen + 20) / 2, overflow: 'visible', pointerEvents: 'none' }}
            >
              <path
                d={'M ' + ((stringLen + 20) / 2) + ',0 Q ' + ((stringLen + 20) / 2 + 6) + ',' + (stringLen / 2) + ' ' + ((stringLen + 20) / 2 - 2) + ',' + stringLen}
                stroke={b.color.dark}
                strokeWidth="1"
                fill="none"
                opacity="0.7"
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
}

// === Animated SVG waves — three overlapping sine waves sliding horizontally ===
function AnimatedWaves({ opacity = 0.85, heightPct = 60, speed = 1 }) {
  // Wave path that repeats seamlessly: 0→w and w→2w are identical, so translateX by -50% loops.
  const wavePath = 'M0,160 C180,80 360,240 540,160 C720,80 900,240 1080,160 C1260,80 1440,240 1620,160 C1800,80 1980,240 2160,160 L2160,360 L0,360 Z';
  return (
    <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, height: heightPct + '%', zIndex: 0, pointerEvents: 'none', overflow: 'hidden', opacity }}>
      <svg viewBox="0 0 2160 360" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, width: '200%', height: '100%', display: 'block' }}>
        <defs>
          <linearGradient id="byalah-wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F25D3D" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#F5B84A" stopOpacity="0.40" />
            <stop offset="100%" stopColor="#FFE4DA" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="byalah-wave-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5B84A" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#FF7F5E" stopOpacity="0.40" />
            <stop offset="100%" stopColor="#F25D3D" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="byalah-wave-grad-3" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE4DA" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#FFD4C2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFBF7" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* Back wave — slowest */}
        <motion.path d={wavePath} fill="url(#byalah-wave-grad-1)" animate={{ x: [0, -1080] }} transition={{ duration: 18 / speed, repeat: Infinity, ease: 'linear' }} style={{ willChange: 'transform' }} />
        {/* Middle wave — medium speed, offset Y */}
        <motion.g animate={{ x: [0, -1080] }} transition={{ duration: 13 / speed, repeat: Infinity, ease: 'linear' }} style={{ willChange: 'transform' }}>
          <path d={wavePath} fill="url(#byalah-wave-grad-2)" transform="translate(0,40)" />
        </motion.g>
        {/* Front wave — fastest, darkest, creates the illusion of depth */}
        <motion.g animate={{ x: [0, -1080] }} transition={{ duration: 9 / speed, repeat: Infinity, ease: 'linear' }} style={{ willChange: 'transform' }}>
          <path d={wavePath} fill="url(#byalah-wave-grad-3)" transform="translate(0,90)" />
        </motion.g>
      </svg>
    </div>
  );
}

// === WebGL flowing noise field (simplex noise colored with the byalah palette) ===
function NoiseField({ speed = 0.12, opacity = 0.75, scale = 1.4 }) {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: false }) || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vertexSrc = 'attribute vec2 a_pos; varying vec2 v_uv; void main(){ v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }';
    const fragSrc = [
      'precision mediump float;',
      'varying vec2 v_uv;',
      'uniform float u_time;',
      'uniform vec2 u_res;',
      'uniform float u_scale;',
      // Simplex noise (Ian McEwan, Ashima Arts, MIT)
      'vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }',
      'vec2 mod289(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }',
      'vec3 permute(vec3 x){ return mod289(((x*34.0)+1.0)*x); }',
      'float snoise(vec2 v){',
      '  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);',
      '  vec2 i = floor(v + dot(v, C.yy));',
      '  vec2 x0 = v - i + dot(i, C.xx);',
      '  vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);',
      '  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;',
      '  i = mod289(i);',
      '  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));',
      '  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);',
      '  m = m*m; m = m*m;',
      '  vec3 x = 2.0 * fract(p * C.www) - 1.0;',
      '  vec3 h = abs(x) - 0.5;',
      '  vec3 ox = floor(x + 0.5);',
      '  vec3 a0 = x - ox;',
      '  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);',
      '  vec3 g;',
      '  g.x = a0.x * x0.x + h.x * x0.y;',
      '  g.yz = a0.yz * x12.xz + h.yz * x12.yw;',
      '  return 130.0 * dot(m, g);',
      '}',
      // Fractional Brownian Motion for richer texture
      'float fbm(vec2 p){',
      '  float v = 0.0; float a = 0.5;',
      '  for(int i=0; i<4; i++){ v += a * snoise(p); p = p*2.0 + vec2(1.3, 1.7); a *= 0.5; }',
      '  return v;',
      '}',
      'void main(){',
      '  vec2 uv = v_uv;',
      '  vec2 p = (uv - 0.5) * vec2(u_res.x/u_res.y, 1.0) * u_scale;',
      '  float t = u_time * 0.35;',
      '  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t)));',
      '  vec2 r = vec2(fbm(p + 4.0*q + vec2(1.7, 9.2) + t*0.15), fbm(p + 4.0*q + vec2(8.3, 2.8) - t*0.15));',
      '  float n = fbm(p + 4.0*r);',
      '  n = smoothstep(-0.5, 1.0, n);',
      '  vec3 magenta = vec3(1.0, 0.18, 0.58);',
      '  vec3 purple  = vec3(0.62, 0.30, 0.87);',
      '  vec3 cyan    = vec3(0.00, 0.96, 1.00);',
      '  vec3 deep    = vec3(0.04, 0.00, 0.10);',
      '  vec3 col = mix(deep, purple, smoothstep(0.15, 0.55, n));',
      '  col = mix(col, magenta, smoothstep(0.35, 0.75, n + 0.08*r.x));',
      '  col = mix(col, cyan, smoothstep(0.7, 1.0, n + 0.1*r.y));',
      '  // Edge vignette so the noise fades near the viewport edges',
      '  float vig = smoothstep(1.2, 0.35, length((uv-0.5)*vec2(1.1,1.3)));',
      '  col *= vig;',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n');

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.warn('[NoiseField] shader error:', gl.getShaderInfoLog(sh)); gl.deleteShader(sh); return null; }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, vertexSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn('[NoiseField] link error:', gl.getProgramInfoLog(prog)); return; }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uScale = gl.getUniformLocation(prog, 'u_scale');
    gl.uniform1f(uScale, scale);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };
    window.addEventListener('resize', resize);
    resize();

    let start = performance.now();
    let raf = 0;
    let alive = true;
    const render = () => {
      if (!alive) return;
      resize();
      const t = (performance.now() - start) / 1000 * speed;
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      try { gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs); } catch (e) {}
    };
  }, [speed, scale]);
  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none', opacity }}
    />
  );
}

// === Neon perspective grid (80s synthwave) — moves forward toward the horizon ===
function NeonGrid({ color = '#F25D3D', accent = '#F5B84A', opacity = 0.5, speed = 4, heightPct = 55 }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: heightPct + '%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
        perspective: '520px',
        perspectiveOrigin: '50% 0%',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
      }}
    >
      {/* Horizon glow line at the top of the grid */}
      <div
        style={{
          position: 'absolute',
          top: '17%',
          left: 0,
          right: 0,
          height: 2,
          background: 'linear-gradient(90deg, transparent 0%, ' + color + ' 25%, ' + accent + ' 50%, ' + color + ' 75%, transparent 100%)',
          boxShadow: '0 0 30px ' + color + ', 0 0 60px ' + accent + ', 0 -8px 40px ' + color,
          zIndex: 2,
        }}
      />
      {/* Soft horizon haze above the line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '22%',
          background: 'radial-gradient(ellipse at center bottom, ' + color + '55 0%, ' + accent + '22 40%, transparent 80%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      {/* The grid itself — tilted and scrolling forward */}
      <motion.div
        style={{
          position: 'absolute',
          top: '18%',
          left: '-50%',
          width: '200%',
          height: '200%',
          transform: 'rotateX(62deg)',
          transformOrigin: '50% 0%',
          backgroundImage:
            'linear-gradient(to right, ' + color + ' 1px, transparent 1px),' +
            'linear-gradient(to bottom, ' + accent + ' 1px, transparent 1px)',
          backgroundSize: '70px 70px',
          opacity,
          willChange: 'background-position',
          filter: 'drop-shadow(0 0 6px ' + color + ') drop-shadow(0 0 14px ' + color + '88)',
        }}
        animate={{ backgroundPosition: ['0px 0px', '0px 70px'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

// === Breathing vignette — radial darkening at the edges that pulses in and out ===
function BreathingVignette({ color = 'rgba(10,1,24,0.85)', innerColor = 'rgba(255,46,147,0.18)', speed = 6, intensity = 0.5 }) {
  return (
    <motion.div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        background: 'radial-gradient(ellipse at center, ' + innerColor + ' 0%, transparent 35%, ' + color + ' 100%)',
        willChange: 'opacity',
        transform: 'translate3d(0,0,0)',
      }}
      animate={{ opacity: [intensity * 0.55, intensity, intensity * 0.55] }}
      transition={{ duration: speed, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

// === Parallax wrapper — children translate vertically based on page scroll ===
// Note: the motion.div below applies a transform, which becomes a containing block for
// any position:fixed descendants (per CSS spec), so the enclosed layers parallax with scroll.
function Parallax({ speed = 0.3, range = 600, children }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, range], [0, range * speed]);
  return (
    <motion.div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', y, willChange: 'transform' }}>
      {children}
    </motion.div>
  );
}

// === Hanging disco ball graphic OLD VERSION (kept for reference, not used) ===
function HangingDiscoBallOld({ size = 130, threadHeight = 90 }) {
  return (
    <motion.div
      style={{ position: 'relative', width: size, display: 'flex', flexDirection: 'column', alignItems: 'center', transformOrigin: '50% 0%' }}
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Thin thread hanging from the top */}
      <div style={{ width: 1, height: threadHeight, background: 'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.25) 100%)', boxShadow: '0 0 4px rgba(255,255,255,0.4)' }} />
      {/* Tiny attachment ring at the top of the ball */}
      <div style={{ width: 8, height: 4, background: 'linear-gradient(180deg, #C0B5D8, #6B5A8C)', borderRadius: 2, marginBottom: -2 }} />
      {/* The ball */}
      <div style={{ position: 'relative', width: size, height: size, filter: 'drop-shadow(0 12px 30px rgba(255,107,203,0.55)) drop-shadow(0 0 50px rgba(0,245,255,0.4))' }}>
        {/* Sphere base — dark/gradient body */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #F5E8FF 0%, #D8BFFF 12%, #9D7BD8 32%, #4A2D7D 65%, #160628 100%)' }} />
        {/* Rotating mirror facet layer — colorful highlights that sweep around */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: 4,
            borderRadius: '50%',
            backgroundImage:
              'radial-gradient(circle at 25% 22%, rgba(255,255,255,0.95) 0%, transparent 7%),' +
              'radial-gradient(circle at 60% 30%, rgba(255,107,203,0.92) 0%, transparent 5%),' +
              'radial-gradient(circle at 30% 55%, rgba(0,245,255,0.9) 0%, transparent 6%),' +
              'radial-gradient(circle at 70% 60%, rgba(255,214,10,0.9) 0%, transparent 5%),' +
              'radial-gradient(circle at 50% 75%, rgba(255,255,255,0.85) 0%, transparent 5%),' +
              'radial-gradient(circle at 80% 45%, rgba(199,125,255,0.92) 0%, transparent 6%),' +
              'radial-gradient(circle at 20% 75%, rgba(255,107,203,0.85) 0%, transparent 5%),' +
              'radial-gradient(circle at 55% 18%, rgba(0,245,255,0.85) 0%, transparent 4%),' +
              'radial-gradient(circle at 38% 38%, rgba(255,255,255,0.7) 0%, transparent 4%)',
            mixBlendMode: 'screen',
            willChange: 'transform',
          }}
        />
        {/* Tile grid pattern simulating mirror facets */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent 0, transparent 9px, rgba(255,255,255,0.18) 9px, rgba(255,255,255,0.18) 10px),' +
              'repeating-linear-gradient(90deg, transparent 0, transparent 9px, rgba(255,255,255,0.18) 9px, rgba(255,255,255,0.18) 10px)',
            mixBlendMode: 'overlay',
          }}
        />
        {/* Counter-rotating second highlight layer for extra sparkle */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: 8,
            borderRadius: '50%',
            backgroundImage:
              'radial-gradient(circle at 40% 30%, rgba(255,255,255,0.85) 0%, transparent 4%),' +
              'radial-gradient(circle at 65% 50%, rgba(255,107,203,0.7) 0%, transparent 3%),' +
              'radial-gradient(circle at 30% 70%, rgba(0,245,255,0.7) 0%, transparent 3%)',
            mixBlendMode: 'screen',
            willChange: 'transform',
          }}
        />
        {/* Bottom inner shadow for sphere depth */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', boxShadow: 'inset -10px -18px 30px rgba(0,0,0,0.6), inset 10px 12px 22px rgba(255,255,255,0.18)', pointerEvents: 'none' }} />
        {/* Top specular highlight */}
        <div style={{ position: 'absolute', top: '15%', left: '25%', width: '22%', height: '14%', borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 40%, rgba(255,255,255,0.85) 0%, transparent 70%)', filter: 'blur(2px)' }} />
      </div>
    </motion.div>
  );
}

// === Lottie Disco Ball — outer container crops the Lottie's internal empty padding via overflow: hidden ===
// Inner DotLottie is rendered LARGER than the outer container and centered, so only the ball shows.
function LottieDiscoBall({ width = 280, src = '/web/content/171806', sway = true, hueShift = 260, cropFactor = 1.42 }) {
  // cropFactor: how much bigger the lottie is rendered vs the visible container.
  // 1.42 means the inner lottie is 42% bigger, which zooms past the ~20% vertical/horizontal padding baked into the .lottie file.
  const inner = Math.round(width * cropFactor);
  const offset = Math.round((inner - width) / 2);
  return (
    <motion.div
      style={{
        width,
        height: width,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '50%',
        transformOrigin: '50% 0%',
        filter: 'hue-rotate(' + hueShift + 'deg) saturate(1.2) drop-shadow(0 14px 40px rgba(157,78,221,0.65)) drop-shadow(0 0 70px rgba(199,125,255,0.5))',
      }}
      animate={sway ? { rotate: [-1.5, 1.5, -1.5] } : {}}
      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div style={{ position: 'absolute', top: -offset, left: -offset, width: inner, height: inner }}>
        <DotLottieReact src={src} loop autoplay style={{ width: '100%', height: '100%' }} />
      </div>
    </motion.div>
  );
}

// === REAL 3D Hanging Disco Ball — mirror tiles arranged on a sphere using CSS preserve-3d ===
function HangingDiscoBall({ size = 160, threadHeight = 240, spinDuration = 8, withPulse = true }) {
  // Build a sphere of tiles using lat/lon grid (denser at equator, sparser at poles)
  const tiles = React.useMemo(() => {
    const list = [];
    const r = size / 2;
    const tileSize = Math.max(9, Math.round(size / 13));
    // Pole caps
    list.push({ key: 'np', lat: 90, lon: 0, sparkle: false, accent: 'mirror' });
    list.push({ key: 'sp', lat: -90, lon: 0, sparkle: false, accent: 'mirror' });
    const accents = ['white', 'pink', 'cyan', 'lavender', 'gold'];
    let idx = 0;
    for (let lat = -75; lat <= 75; lat += 15) {
      const ringDensity = Math.max(6, Math.round(28 * Math.cos(lat * Math.PI / 180)));
      for (let i = 0; i < ringDensity; i++) {
        const lon = (i / ringDensity) * 360;
        // Some tiles get a colored accent (rare bright tiles for sparkle)
        const isAccent = (idx % 13) === 0;
        list.push({
          key: 'l' + lat + '_' + i,
          lat, lon,
          sparkle: isAccent,
          accent: isAccent ? accents[(idx * 3) % accents.length] : 'mirror',
          tileSize,
        });
        idx += 1;
      }
    }
    return { list, r, tileSize };
  }, [size]);

  // Polished mirror look — radial gradients with bright specular highlights
  const accentColors = {
    mirror:   { base: 'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #F8F2FF 18%, #D8C5F0 45%, #8C76B8 78%, #3D2B5C 100%)', glow: 'rgba(255,255,255,0.55)' },
    white:    { base: 'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFFFFF 25%, #E8DBFF 55%, #9D7BD8 100%)', glow: 'rgba(255,255,255,0.95)' },
    pink:     { base: 'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFE4DA 25%, #F25D3D 60%, #4A160D 100%)', glow: 'rgba(242,93,61,0.95)' },
    cyan:     { base: 'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFE4DA 25%, #FF7F5E 60%, #7E2516 100%)', glow: 'rgba(255,127,94,0.95)' },
    lavender: { base: 'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFD4C2 25%, #E89BA8 60%, #7B3F6B 100%)', glow: 'rgba(232,155,168,0.95)' },
    gold:     { base: 'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFF3B8 25%, #F5B84A 60%, #7E2516 100%)', glow: 'rgba(245,184,74,0.95)' },
  };

  return (
    <motion.div
      style={{ position: 'relative', width: size, display: 'flex', flexDirection: 'column', alignItems: 'center', transformOrigin: '50% 0%' }}
      animate={{ rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Long thin thread — starts at top */}
      <div style={{ width: 1.5, height: threadHeight, background: 'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.4) 100%)', boxShadow: '0 0 6px rgba(255,255,255,0.5), 0 0 14px rgba(255,255,255,0.25)' }} />
      {/* Attachment cap */}
      <div style={{ width: 12, height: 6, background: 'linear-gradient(180deg, #E8DFFF 0%, #9D88C7 50%, #4A3870 100%)', borderRadius: 3, marginBottom: -3, boxShadow: '0 2px 6px rgba(0,0,0,0.5)' }} />
      {/* 3D sphere container with perspective + pulse rings */}
      <div style={{ width: size, height: size, perspective: 900, position: 'relative', filter: 'drop-shadow(0 18px 40px rgba(255,107,203,0.65)) drop-shadow(0 0 70px rgba(0,245,255,0.5))' }}>
        {/* Pulse rings emanating from the ball center */}
        {withPulse && (
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}>
            {[0, 1, 2, 3].map(i => (
              <motion.div
                key={'pulse-' + i}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2,
                  borderRadius: '50%',
                  border: '2px solid rgba(255,46,147,0.55)',
                  boxShadow: '0 0 30px rgba(255,46,147,0.4)',
                }}
                initial={{ scale: 0.6, opacity: 0.6 }}
                animate={{ scale: [0.6, 4], opacity: [0.6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeOut', delay: i * 1.25 }}
              />
            ))}
          </div>
        )}
        {/* Atmospheric outer glow */}
        <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', background: 'radial-gradient(circle at 38% 32%, rgba(255,255,255,0.22) 0%, rgba(255,107,203,0.1) 28%, transparent 58%)', pointerEvents: 'none' }} />
        {/* Rotating 3D sphere */}
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: spinDuration, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          {tiles.list.map((t) => {
            const c = accentColors[t.accent];
            return (
              <div
                key={t.key}
                style={{
                  position: 'absolute',
                  width: tiles.tileSize,
                  height: tiles.tileSize,
                  marginLeft: -tiles.tileSize / 2,
                  marginTop: -tiles.tileSize / 2,
                  background: c.base,
                  borderRadius: 1.5,
                  boxShadow: t.sparkle
                    ? ('0 0 ' + (tiles.tileSize * 1.2) + 'px ' + c.glow + ', inset 0 0 5px rgba(255,255,255,0.85), inset 0 0 12px ' + c.glow)
                    : 'inset 0 0 3px rgba(255,255,255,0.55), inset 1px 1px 2px rgba(255,255,255,0.4)',
                  border: '1px solid rgba(0,0,0,0.45)',
                  transform: 'rotateY(' + t.lon + 'deg) rotateX(' + (-t.lat) + 'deg) translateZ(' + tiles.r + 'px)',
                  backfaceVisibility: 'hidden',
                }}
              />
            );
          })}
        </motion.div>
        {/* Strong directional shading overlay (fixed in viewport, not rotating) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.18) 22%, transparent 45%), radial-gradient(circle at 75% 78%, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 30%, transparent 60%)',
            mixBlendMode: 'overlay',
            pointerEvents: 'none',
          }}
        />
        {/* Hot specular highlight — the bright spot you always see on a polished mirror ball */}
        <div
          style={{
            position: 'absolute',
            top: '14%',
            left: '24%',
            width: '20%',
            height: '14%',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 40% 40%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.5) 35%, transparent 75%)',
            filter: 'blur(1.5px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
        {/* Secondary smaller highlight */}
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '60%',
            width: '8%',
            height: '6%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 70%)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      </div>
    </motion.div>
  );
}

// === Disco ball reflections — light specks cast onto the room that rotate and twinkle ===
function DiscoBall({ count = 20, speed = 28, opacity = 0.9 }) {
  const specks = React.useMemo(() => {
    const palette = ['#FFFFFF', '#FFE4DA', '#FFD4C2', '#F5B84A', '#FF7F5E'];
    return Array.from({ length: count }).map((_, i) => {
      // Spread specks in a ring around the virtual ball (center of screen)
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.3;
      const radius = 38 + ((i * 11) % 28); // 38%-66% from center
      const x = 50 + Math.cos(angle) * radius;
      const y = 50 + Math.sin(angle) * radius * 0.7;
      return {
        left: x + '%',
        top: y + '%',
        size: 6 + (i % 4) * 2,
        color: palette[i % palette.length],
        dur: 1.6 + ((i * 7) % 8) * 0.18,
        delay: (i * 0.22) % 4,
      };
    });
  }, [count]);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden', opacity }}>
      {/* Rotating container — rotates whole ring of specks to simulate the ball spinning */}
      <motion.div style={{ position: 'absolute', top: '50%', left: '50%', width: 1, height: 1, transformOrigin: '0 0', willChange: 'transform' }} animate={{ rotate: 360 }} transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}>
        {specks.map((s, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: 'calc(' + s.left + ' - 50vw)',
              top: 'calc(' + s.top + ' - 50vh)',
              width: s.size,
              height: s.size,
              borderRadius: '50%',
              background: s.color,
              boxShadow: '0 0 ' + (s.size * 3) + 'px ' + s.color + ', 0 0 ' + (s.size * 6) + 'px ' + s.color + '55',
              transform: 'translate3d(0,0,0)',
              willChange: 'opacity, transform',
            }}
            animate={{ opacity: [0, 1, 0], scale: [0.4, 1.4, 0.4] }}
            transition={{ duration: s.dur, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
          />
        ))}
      </motion.div>
      {/* Counter-rotating inner ring for more depth */}
      <motion.div style={{ position: 'absolute', top: '50%', left: '50%', width: 1, height: 1, transformOrigin: '0 0', willChange: 'transform' }} animate={{ rotate: -360 }} transition={{ duration: speed * 1.4, repeat: Infinity, ease: 'linear' }}>
        {specks.slice(0, Math.max(6, Math.floor(count / 2))).map((s, i) => {
          // Inner ring at tighter radius
          const angle = (i / Math.floor(count / 2)) * Math.PI * 2 + 0.4;
          const radius = 18 + ((i * 9) % 14);
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius * 0.7;
          return (
            <motion.div
              key={'inner-' + i}
              style={{
                position: 'absolute',
                left: 'calc(' + x + 'vw)',
                top: 'calc(' + y + 'vh)',
                width: s.size + 2,
                height: s.size + 2,
                borderRadius: '50%',
                background: s.color,
                boxShadow: '0 0 ' + (s.size * 4) + 'px ' + s.color,
                transform: 'translate3d(0,0,0)',
                willChange: 'opacity, transform',
              }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.2, 0.5] }}
              transition={{ duration: s.dur + 0.3, repeat: Infinity, ease: 'easeInOut', delay: s.delay + 0.5 }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

// === Aurora background blobs that drift (no blur filter, just radial gradient) ===
function Aurora({ opacity = 0.45, count = 2 }) {
  const blobs = [
    { c1: 'rgba(255,46,147,0.6)', c2: 'rgba(157,78,221,0)', x: '5%', y: '5%', size: 600, dur: 20 },
    { c1: 'rgba(0,245,255,0.5)', c2: 'rgba(157,78,221,0)', x: '55%', y: '25%', size: 520, dur: 26 },
    { c1: 'rgba(255,107,203,0.5)', c2: 'rgba(255,214,10,0)', x: '20%', y: '65%', size: 560, dur: 30 },
  ].slice(0, count);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden', opacity }}>
      {blobs.map((b, i) => (
        <motion.div key={i} style={{ position: 'absolute', left: b.x, top: b.y, width: b.size, height: b.size, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, ' + b.c1 + ' 0%, ' + b.c2 + ' 60%)', transform: 'translate3d(0,0,0)', willChange: 'transform' }} animate={{ x: [0, 50, 0], y: [0, -40, 0] }} transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
    </div>
  );
}

function SparkleMark({ size = 64 }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}>
      <defs>
        <linearGradient id="byMarkG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7F5E"/>
          <stop offset="0.4" stopColor="#F25D3D"/>
          <stop offset="0.75" stopColor="#F5B84A"/>
          <stop offset="1" stopColor="#FFE4DA"/>
        </linearGradient>
      </defs>
      <path d="M50 8 L56 44 L92 50 L56 56 L50 92 L44 56 L8 50 L44 44 Z" fill="url(#byMarkG)" opacity="0.92"/>
      <path d="M50 18 L54 46 L82 50 L54 54 L50 82 L46 54 L18 50 L46 46 Z" fill="#FFFFFF" opacity="0.35"/>
      <circle cx="50" cy="50" r="5" fill="#FFFFFF"/>
    </motion.svg>
  );
}

function TeaCupLogo(props) { return <SparkleMark {...props} />; }

function WordmarkLogo({ size = 56 }) {
  return (
    <motion.h1 className="byalah-display-bold byalah-grad-text" style={{ fontSize: size, margin: 0, lineHeight: 0.95, letterSpacing: '-0.03em' }} initial={{ opacity: 0, y: 14, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.7, ease: easeOutExpo }}>byalah</motion.h1>
  );
}

// Module-level cache so each navigation reuses the SVG text without refetching or remounting size.
const BAYALAH_LOGO_CACHE = { svg: null, pending: null };
// === Motion-idiomatic confetti rain ===
// One <MotionConfetti /> renders N pieces. Each piece's y, x, rotation are driven by a single shared
// useTime() motion value via useTransform — no setTimeout, no re-renders, GPU-friendly.
// Honours user's prefers-reduced-motion via useReducedMotion().
function MotionConfettiPiece({ time, i, vh, count }) {
  const colors = ['#F25D3D','#F5B84A','#E89BA8','#8EC8B8','#7B3F6B','#FF7F5E','#FFA58A','#FFD4C2'];
  const color = colors[i % colors.length];
  const baseLeft = (i * 7.3) % 100;
  const dur = 5000 + (i % 5) * 700;            // 5–8s per piece
  const delay = (i % 9) * 600;                  // 0–4.8s stagger
  const swayAmp = i % 2 === 0 ? 18 : -18;       // alternating x sway
  const totalRot = 360 + (i % 5) * 180;         // 1–3 full spins per cycle
  const size = 6 + (i % 4) * 2;
  const height = 10 + (i % 3) * 4;

  // Map elapsed time to a 0–1 progress that loops every `dur` ms, offset by `delay`.
  const progress = useTransform(time, (t) => {
    const adjusted = ((t - delay) % dur + dur) % dur;
    return adjusted / dur;
  });
  // y: from -30px to vh + 30px
  const y = useTransform(progress, [0, 1], [-30, vh + 30]);
  // rotate: continuous spin
  const rotate = useTransform(progress, [0, 1], [0, totalRot]);
  // x sway: sin curve so it looks like falling paper, not a robot
  const x = useTransform(progress, (p) => Math.sin(p * Math.PI * 2) * swayAmp);
  // gentle fade-out near bottom
  const opacity = useTransform(progress, [0, 0.05, 0.85, 1], [0, 0.85, 0.85, 0]);

  return (
    <motion.div style={{ position: 'absolute', top: 0, left: baseLeft + '%', width: size, height: height, borderRadius: 2, background: color, y, x, rotate, opacity, willChange: 'transform' }} />
  );
}

function MotionConfetti({ count = 36, vh }) {
  const reduce = useReducedMotion();
  const time = useTime();
  const [viewportH, setViewportH] = React.useState(vh || (typeof window !== 'undefined' ? window.innerHeight : 800));
  React.useEffect(() => {
    if (vh) return;
    const onResize = () => setViewportH(window.innerHeight);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [vh]);
  if (reduce) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: count }).map((_, i) => (
        <MotionConfettiPiece key={i} time={time} i={i} vh={viewportH} count={count} />
      ))}
    </div>
  );
}

// =============================================================
// === i18n: dictionary + t() helper + LangToggle component  ===
// =============================================================
const T = {
  en: {
    // Common
    'common.loading': 'Loading…', 'common.publish': 'Publish', 'common.saving': 'Saving…',
    'common.cancel': 'Cancel', 'common.back': 'Back', 'common.send': 'Send', 'common.send_code': 'Send code',
    'common.public': 'Public', 'common.private': 'Private', 'common.open': 'Open →',
    'common.collapse': 'Collapse', 'common.published': 'Published!', 'common.invitation_ready': 'Your invite is live ✨',
    // Auth
    'auth.welcome_back': 'Welcome back', 'auth.join_party': 'Join the party',
    'auth.tag_signup': 'We will text you a code to confirm.', 'auth.tag_signin': 'We will text a code to sign you in.',
    'auth.phone': 'Phone number', 'auth.country': 'Country', 'auth.have_account': 'Already on byalah?', 'auth.sign_in': 'Sign in',
    'auth.new_here': 'New here?', 'auth.create_account': 'Create an account',
    'auth.enter_code': 'Enter the code', 'auth.sent_to': 'Sent to', 'auth.test_mode': 'Test mode: any 4 digits will work',
    'auth.verifying': 'Verifying…', 'auth.didnt_get': "Didn't get the code?", 'auth.resend': 'Resend', 'auth.sent': 'Sent!',
    'auth.your_name': 'Your name', 'auth.reset_pw': 'Reset your password',
    'auth.reset_help': "Enter your email and we'll send you a reset link.",
    'auth.check_inbox': 'Check your inbox', 'auth.send_reset': 'Send reset link',
    'auth.back_signin': 'Back to sign in', 'auth.remembered': 'Remembered it?',
    // Splash
    'splash.tagline': 'where the party lives', 'splash.cta': 'Get started',
    // Home
    'home.hey': 'Hey {name}', 'home.subtitle': "It's a great day for a byalah.",
    'home.throw_one': 'Throw one →', 'home.next_up': 'Next up', 'home.empty_title': 'No parties on your list yet.',
    'home.empty_sub': 'Host or RSVP to get started.', 'home.throw_byalah': 'Throw a byalah',
    'home.role.host': 'Host', 'home.role.going': 'Going', 'home.role.maybe': 'Maybe', 'home.role.invited': 'Invited',
    // Create
    'create.untitled': 'Untitled gathering', 'create.honored_names': 'Honored names',
    'create.invitation_text': 'Invitation text', 'create.tap_for_ai': 'Tap ✨ to let AI suggest invitation text',
    'create.suggest_text': '✨ Suggest text', 'create.generate': '🖼 Generate', 'create.from_ref': '📷 From ref',
    'create.ai_remaining': '{n} AI requests left today',
    'create.add_more': 'Add more', 'create.notes_en': 'Notes for guests',
    'create.when': 'When', 'create.where': 'Where', 'create.add_a_place': 'Add a place', 'create.city': 'City',
    'create.capacity': 'Capacity', 'create.unlimited': 'Unlimited', 'create.cost': 'Cost per person', 'create.free': 'Free',
    'create.rsvp_deadline': 'RSVP deadline', 'create.theme_label': 'Pick a theme (background tint)',
    'create.effect_label': 'Pick an effect', 'create.settings_label': 'Event settings',
    'create.make_public': 'Make it public', 'create.make_public_sub': 'Show in Explore feed',
    'create.guest_approval': 'Guest approval', 'create.guest_approval_sub': 'Review RSVPs before confirming', 'create.coming_soon': 'Coming soon',
    'create.bar.theme': 'Theme', 'create.bar.effects': 'Effects', 'create.bar.settings': 'Settings',
    'create.choose_option': 'Choose an option',
    'create.addon.link': 'Link', 'create.addon.playlist': 'Playlist', 'create.addon.dress_code': 'Dress code',
    'create.addon.address': 'Full address', 'create.addon.registry': 'Registry', 'create.addon.food': 'Menu',
    'create.addon.parking': 'Parking', 'create.addon.accommodations': 'Stay',
    // Templates (event types)
    'tpl.engagement': 'Engagement', 'tpl.dinner': 'Dinner', 'tpl.birthday_girl': "Girl's birthday",
    'tpl.birthday_boy': "Boy's birthday", 'tpl.graduation': 'Graduation', 'tpl.baby': 'New baby',
    'tpl.aqeeqah': 'Aqeeqah', 'tpl.iftar': 'Ramadan iftar', 'tpl.memorial': 'Memorial', 'tpl.general': 'Party',
    // Settings
    'settings.title': 'Settings', 'settings.account': 'Account', 'settings.notifications': 'Notifications',
    'settings.notifications_sub': 'Reminders & updates', 'settings.calendar_sync': 'Calendar sync',
    'settings.calendar_sync_sub': 'Apple / Google Calendar', 'settings.accessibility': 'Accessibility',
    'settings.accessibility_sub': 'Text size, reduced motion', 'settings.app_icon': 'App icon',
    'settings.app_icon_sub': 'Choose your tea cup', 'settings.help': 'Help center', 'settings.feedback': 'Send feedback',
    'settings.about': 'About byalah', 'settings.signout': 'Sign out', 'settings.language': 'Language',
    'settings.language_sub': 'App display language', 'settings.tagline': 'byalah · where the party lives',
    // Profile
    'profile.party_started': "Let's get the party started",
    'profile.party_sub': 'Your gatherings, RSVPs, and cards will show up right here.',
    // Event detail
    'event.you_invited': "You're invited", 'event.hosted_by': 'Hosted by', 'event.the_vibe': 'The vibe',
    'event.location': 'Location', 'event.details': 'Details', 'event.guest_list': 'Guest list',
    'event.activity': 'Activity', 'event.comments': 'Comments', 'event.add_comment': 'Add a comment…',
    'event.first_to_say': 'Be the first to say something ✨', 'event.going': 'Going', 'event.maybe': 'Maybe',
    'event.cant_go': "Can't go", 'event.view_all': 'View all guests', 'event.hide': 'Hide guest list',
    'event.host': 'Host', 'event.cohost': 'Co-host', 'event.you_going': "You're going?",
  },
  ar: {
    'common.loading': 'جارٍ…', 'common.publish': 'نشر', 'common.saving': 'جارٍ الحفظ…',
    'common.cancel': 'إلغاء', 'common.back': 'رجوع', 'common.send': 'إرسال', 'common.send_code': 'أرسل الرمز',
    'common.public': 'عام', 'common.private': 'خاص', 'common.open': 'فتح →',
    'common.collapse': 'طو', 'common.published': 'تم النشر!', 'common.invitation_ready': 'دعوتك جاهزة ✨',
    'auth.welcome_back': 'أهلاً بعودتك', 'auth.join_party': 'انضم للحفل',
    'auth.tag_signup': 'سنرسل لك رمزاً للتأكيد.', 'auth.tag_signin': 'سنرسل لك رمزاً لتسجيل الدخول.',
    'auth.phone': 'رقم الجوال', 'auth.country': 'الدولة', 'auth.have_account': 'لديك حساب في بيالة؟', 'auth.sign_in': 'تسجيل الدخول',
    'auth.new_here': 'جديد هنا؟', 'auth.create_account': 'أنشئ حساباً',
    'auth.enter_code': 'أدخل الرمز', 'auth.sent_to': 'أُرسل إلى', 'auth.test_mode': 'وضع اختبار: أي 4 أرقام تعمل',
    'auth.verifying': 'جارٍ التحقق…', 'auth.didnt_get': 'لم يصلك الرمز؟', 'auth.resend': 'أعد الإرسال', 'auth.sent': 'تم الإرسال!',
    'auth.your_name': 'اسمك', 'auth.reset_pw': 'إعادة تعيين كلمة المرور',
    'auth.reset_help': 'أدخل بريدك وسنرسل لك رابط إعادة التعيين.',
    'auth.check_inbox': 'تحقّق من بريدك', 'auth.send_reset': 'أرسل الرابط',
    'auth.back_signin': 'عودة لتسجيل الدخول', 'auth.remembered': 'تذكرتها؟',
    'splash.tagline': 'حيث تعيش الحفلة', 'splash.cta': 'ابدأ',
    'home.hey': 'أهلاً {name}', 'home.subtitle': 'يوم جميل لبيالة.',
    'home.throw_one': 'أقم دعوة →', 'home.next_up': 'القادم', 'home.empty_title': 'لا توجد دعوات بعد.',
    'home.empty_sub': 'أقم دعوة أو أجب على دعوة.', 'home.throw_byalah': 'أقم بيالة',
    'home.role.host': 'مضيف', 'home.role.going': 'سأحضر', 'home.role.maybe': 'ربّما', 'home.role.invited': 'مدعو',
    'create.untitled': 'دعوة جديدة', 'create.honored_names': 'الأسماء المُكرّمة',
    'create.invitation_text': 'نص الدعوة', 'create.tap_for_ai': 'اضغط ✨ ليقترح الذكاء نص الدعوة',
    'create.suggest_text': '✨ اقترح نص', 'create.generate': '🖼 ولّد', 'create.from_ref': '📷 من صورة',
    'create.ai_remaining': 'متبقّي {n} طلب ذكاء اليوم',
    'create.add_more': 'أضف المزيد', 'create.notes_en': 'ملاحظات للضيوف',
    'create.when': 'متى', 'create.where': 'أين', 'create.add_a_place': 'أضف مكاناً', 'create.city': 'المدينة',
    'create.capacity': 'عدد المدعوين', 'create.unlimited': 'غير محدد', 'create.cost': 'التكلفة للفرد', 'create.free': 'مجاني',
    'create.rsvp_deadline': 'آخر موعد للرد', 'create.theme_label': 'اختر لون الخلفية',
    'create.effect_label': 'اختر تأثيراً', 'create.settings_label': 'إعدادات الدعوة',
    'create.make_public': 'اجعلها عامة', 'create.make_public_sub': 'تظهر في القائمة العامة',
    'create.guest_approval': 'موافقة الضيوف', 'create.guest_approval_sub': 'مراجعة الردود قبل التأكيد', 'create.coming_soon': 'قريباً',
    'create.bar.theme': 'خلفية', 'create.bar.effects': 'تأثيرات', 'create.bar.settings': 'إعدادات',
    'create.choose_option': 'اختر صيغة',
    'create.addon.link': 'رابط', 'create.addon.playlist': 'قائمة أغاني', 'create.addon.dress_code': 'الزي',
    'create.addon.address': 'العنوان الكامل', 'create.addon.registry': 'قائمة هدايا', 'create.addon.food': 'القائمة',
    'create.addon.parking': 'مواقف', 'create.addon.accommodations': 'إقامة',
    'tpl.engagement': 'خطوبة', 'tpl.dinner': 'دعوة عشاء', 'tpl.birthday_girl': 'ميلاد بنت',
    'tpl.birthday_boy': 'ميلاد ولد', 'tpl.graduation': 'تخرّج', 'tpl.baby': 'مولود',
    'tpl.aqeeqah': 'عقيقة', 'tpl.iftar': 'إفطار', 'tpl.memorial': 'عزاء', 'tpl.general': 'دعوة',
    'settings.title': 'الإعدادات', 'settings.account': 'الحساب', 'settings.notifications': 'الإشعارات',
    'settings.notifications_sub': 'التذكيرات والتحديثات', 'settings.calendar_sync': 'مزامنة التقويم',
    'settings.calendar_sync_sub': 'أبل / جوجل كالندر', 'settings.accessibility': 'إمكانية الوصول',
    'settings.accessibility_sub': 'حجم الخط، الحركة المخففة', 'settings.app_icon': 'أيقونة التطبيق',
    'settings.app_icon_sub': 'اختر أيقونتك', 'settings.help': 'مركز المساعدة', 'settings.feedback': 'أرسل ملاحظات',
    'settings.about': 'عن بيالة', 'settings.signout': 'تسجيل الخروج', 'settings.language': 'اللغة',
    'settings.language_sub': 'لغة عرض التطبيق', 'settings.tagline': 'بيالة · حيث تعيش الحفلة',
    'profile.party_started': 'لنبدأ الحفلة',
    'profile.party_sub': 'دعواتك وردودك ستظهر هنا.',
    'event.you_invited': 'أنت مدعو', 'event.hosted_by': 'يستضيفها', 'event.the_vibe': 'الأجواء',
    'event.location': 'الموقع', 'event.details': 'التفاصيل', 'event.guest_list': 'قائمة الضيوف',
    'event.activity': 'النشاط', 'event.comments': 'التعليقات', 'event.add_comment': 'أضف تعليقاً…',
    'event.first_to_say': 'كن أول من يعلّق ✨', 'event.going': 'سأحضر', 'event.maybe': 'ربّما',
    'event.cant_go': 'لا أستطيع', 'event.view_all': 'عرض الكل', 'event.hide': 'إخفاء القائمة',
    'event.host': 'مضيف', 'event.cohost': 'مضيف مشارك', 'event.you_going': 'ستحضر؟',
  },
};
// Translation lookup. Falls back EN -> AR -> the key itself.
function t(lang, key, vars) {
  const dict = (T[lang] || T.en);
  let s = dict[key];
  if (s === undefined) s = T.en[key];
  if (s === undefined) s = key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
// Hook: returns [lang, setLang]. Persists to localStorage and toggles body.rtl.
function useLang(globalState, setGlobalState) {
  const lang = (globalState && globalState.lang) || 'ar';
  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', lang);
      document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      if (document.body) document.body.classList.toggle('rtl', lang === 'ar');
    }
  }, [lang]);
  const set = (next) => {
    if (typeof window !== 'undefined' && window.localStorage) window.localStorage.setItem('byalah_lang', next);
    setGlobalState((prev) => ({ ...prev, lang: next }));
  };
  return [lang, set];
}
function LangToggle({ lang, onChange }) {
  return (
    <div className="byalah-segment" style={{ background: 'var(--cream-200)' }}>
      <button type="button" className={'byalah-segment-btn' + (lang === 'en' ? ' active' : '')} onClick={() => onChange('en')}>EN</button>
      <button type="button" className={'byalah-segment-btn' + (lang === 'ar' ? ' active' : '')} onClick={() => onChange('ar')}>عربي</button>
    </div>
  );
}

function BayalahLogo({ size = 60, url }) {
  const src = url || '/web/content/192840';
  const [svg, setSvg] = React.useState(BAYALAH_LOGO_CACHE.svg);
  React.useEffect(() => {
    if (BAYALAH_LOGO_CACHE.svg) { setSvg(BAYALAH_LOGO_CACHE.svg); return; }
    if (!BAYALAH_LOGO_CACHE.pending) {
      BAYALAH_LOGO_CACHE.pending = fetch(src).then(r => r.text()).then(t => {
        // Strip width/height from the root <svg> so the wrapper controls size.
        const cleaned = t.replace(/<svg([^>]*?)\s+width="[^"]*"/, '<svg$1').replace(/<svg([^>]*?)\s+height="[^"]*"/, '<svg$1');
        BAYALAH_LOGO_CACHE.svg = cleaned;
        return cleaned;
      }).catch(() => null);
    }
    let cancelled = false;
    BAYALAH_LOGO_CACHE.pending.then(t => { if (!cancelled && t) setSvg(t); });
    return () => { cancelled = true; };
  }, [src]);
  // Wrapper sets the width; CSS in shared_styles forces inner svg to width:100% / height:auto.
  return (
    <div className="bayalah-logo" style={{ width: size, height: 'auto', minHeight: size * 322 / 309 }} dangerouslySetInnerHTML={svg ? { __html: svg } : undefined} />
  );
}

function IconHome(props) { return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 10.5L12 3l9 7.5V20a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z"/></svg>); }
function IconCalendar(props) { return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>); }
function IconCompass(props) { return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><path d="M16 8l-2 6-6 2 2-6z"/></svg>); }
function IconUser(props) { return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>); }
function IconChat(props) { return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>); }
function IconSend(props) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>); }
function IconBack(props) { return (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>); }
function IconPlus(props) { return (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" {...props}><path d="M12 5v14M5 12h14"/></svg>); }
function IconBell(props) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>); }
function IconSearch(props) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>); }
function IconMap(props) { return (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>); }
function IconClock(props) { return (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>); }
function IconShare(props) { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>); }
function IconGear(props) { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>); }
function IconChevronLeft(props) { return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 18l-6-6 6-6"/></svg>); }
function IconX(props) { return (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}><path d="M18 6L6 18M6 6l12 12"/></svg>); }
function IconSparkle(props) { return (<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg>); }
function IconMusic(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>); }
function IconLink(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>); }
function IconCash(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>); }
function IconUsers(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>); }
function IconTshirt(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>); }
function IconHourglass(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 2h12M6 22h12M7 2v7l5 3 5-3V2M7 22v-7l5-3 5 3v7"/></svg>); }
function IconGift(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>); }
function IconPalette(props) { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2A10 10 0 0 0 2 12c0 5.5 4.5 10 10 10 2 0 2-1 2-2 0-1-1-1-1-2s1-2 2-2 3 0 3-4a10 10 0 0 0-6-10z"/></svg>); }
function IconWand(props) { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="19" y1="4" x2="5" y2="18"/><path d="M13 2v4M20 9h4M2 15h4M11 22v-4"/></svg>); }
function IconGrid(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>); }
function IconList(props) { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>); }

function Button({ children, onClick, variant = 'primary', disabled, type = 'button', className = '' }) {
  const cls = variant === 'primary' ? 'byalah-btn byalah-btn-primary' : variant === 'ghost' ? 'byalah-btn byalah-btn-ghost' : variant === 'danger' ? 'byalah-btn byalah-btn-danger' : 'byalah-btn byalah-btn-secondary';
  return (
    <motion.button type={type} className={cls + ' ' + className} onClick={onClick} disabled={disabled} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.95 }} transition={springBouncy}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{children}</span>
    </motion.button>
  );
}

function TextInput({ label, type = 'text', value, onChange, placeholder, autoComplete, autoFocus }) {
  return (
    <motion.div style={{ marginBottom: 16 }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: easeOutExpo }}>
      {label && <label className="byalah-label">{label}</label>}
      <motion.input className="byalah-input" type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} autoFocus={autoFocus} whileFocus={{ scale: 1.01 }} transition={springSnap} />
    </motion.div>
  );
}

function nav(path) { window.location.hash = '#' + path; }

function toEnglishDigits(str) {
  if (!str) return str;
  return String(str).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => {
    const code = d.charCodeAt(0);
    if (code >= 0x0660 && code <= 0x0669) return String(code - 0x0660);
    if (code >= 0x06F0 && code <= 0x06F9) return String(code - 0x06F0);
    return d;
  });
}

function Particles({ count = 18 }) {
  const colors = ['p-m','p-p','p-c','p-v','p-g'];
  const items = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({ id: i, top: Math.random() * 100, left: Math.random() * 100, size: 3 + Math.random() * 6, delay: Math.random() * 5, dur: 6 + Math.random() * 6, color: colors[i % colors.length] });
    }
    return arr;
  }, [count]);
  return (
    <div className="byalah-particles">
      {items.map(p => (
        <motion.div key={p.id} className={'byalah-particle ' + p.color} style={{ top: p.top + '%', left: p.left + '%', width: p.size, height: p.size }} animate={{ y: [0, -30, 0], x: [0, 12, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
    </div>
  );
}

function Burst({ show, count = 24, colors = ['#F25D3D','#F5B84A','#E89BA8','#8EC8B8','#7B3F6B','#FF7F5E'] }) {
  return (
    <AnimatePresence>
      {show && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {Array.from({ length: count }).map((_, i) => {
            const angle = (i / count) * Math.PI * 2;
            const dist = 80 + (i % 3) * 30;
            return (
              <motion.div key={i} initial={{ x: 0, y: 0, scale: 0, opacity: 1 }} animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, scale: [0, 1.2, 0], opacity: [1, 1, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.9 + (i % 4) * 0.15, ease: easeOutExpo }} style={{ position: 'absolute', width: 10, height: 10, borderRadius: '50%', background: colors[i % colors.length], boxShadow: '0 0 14px ' + colors[i % colors.length] }} />
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}

function SuccessCheck({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={springBouncy} style={{ width: 84, height: 84, borderRadius: '50%', background: 'var(--coral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--sh-pop)' }}>
          <motion.svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <motion.path d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, ease: easeOutExpo, delay: 0.1 }} />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FlyUpEmoji({ show, emoji = '🎉' }) {
  return (
    <AnimatePresence>
      {show && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div key={i} initial={{ x: (i - 4) * 8, y: 0, opacity: 1, scale: 0.6 }} animate={{ x: (i - 4) * 28 + (Math.random() * 20 - 10), y: -180 - (i % 3) * 30, opacity: [1, 1, 0], scale: [0.6, 1.3, 0.8] }} transition={{ duration: 1.4 + (i % 3) * 0.2, ease: 'easeOut' }} style={{ position: 'absolute', fontSize: 28 + (i % 3) * 6, pointerEvents: 'none', zIndex: 100 }}>{emoji}</motion.div>
          ))}
        </>
      )}
    </AnimatePresence>
  );
}

function Confetti({ count = 24 }) {
  const colors = ['#F25D3D','#F5B84A','#E89BA8','#8EC8B8','#7B3F6B','#FF7F5E','#FFA58A'];
  const items = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({ id: i, left: Math.random() * 100, size: 6 + Math.random() * 6, height: 10 + Math.random() * 8, delay: Math.random() * 1.5, dur: 2.5 + Math.random() * 2, color: colors[i % colors.length], endRot: 360 + Math.random() * 540 });
    }
    return arr;
  }, [count]);
  return (
    <div className="byalah-particles">
      {items.map(c => (
        <motion.div key={c.id} style={{ position: 'absolute', top: -20, left: c.left + '%', width: c.size, height: c.height, borderRadius: 2, background: c.color }} initial={{ y: -20, rotate: 0, opacity: 1 }} animate={{ y: '110vh', rotate: c.endRot, opacity: 0 }} transition={{ duration: c.dur, delay: c.delay, ease: 'easeIn' }} />
      ))}
    </div>
  );
}

function BottomSheet({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="byalah-sheet-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose} />
          <motion.div
            className="byalah-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            {/* Drag handle - only this small strip listens for drag */}
            <motion.div
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(e, info) => { if (info.offset.y > 100 || info.velocity.y > 500) onClose(); }}
              style={{ padding: '14px 0 6px', cursor: 'grab', touchAction: 'none', flexShrink: 0 }}
            >
              <div className="byalah-sheet-handle" style={{ margin: '0 auto', width: 48, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.3)' }} />
            </motion.div>
            {title && <div className="byalah-sheet-title" style={{ flexShrink: 0 }}>{title}</div>}
            {/* Content rendered directly - sheet itself scrolls */}
            <div style={{ paddingBottom: 12 }}>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function SearchSheet({ open, onClose, events }) {
  const [query, setQuery] = React.useState('');
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (!open) setQuery('');
    else setTimeout(() => { if (inputRef.current) inputRef.current.focus(); }, 240);
  }, [open]);
  const q = query.trim().toLowerCase();
  const allEvents = events || [];
  const results = q
    ? allEvents.filter(e => (((e.name || '') + ' ' + (e.location || '') + ' ' + (e.city || '') + ' ' + (e.host_name || '')).toLowerCase().indexOf(q) !== -1)).slice(0, 40)
    : allEvents.slice(0, 40);

  const fmt = (s) => {
    if (!s) return 'TBD';
    const d = new Date(s.replace(' ', 'T'));
    if (isNaN(d.getTime())) return s;
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    return days[d.getDay()] + ' ' + d.getHours() + ':' + d.getMinutes().toString().padStart(2, '0');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} style={{ position: 'fixed', inset: 0, background: 'rgba(10,1,24,0.97)', backdropFilter: 'blur(24px)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.05 }} style={{ padding: 'calc(env(safe-area-inset-top, 0px) + 18px) 18px 14px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <motion.button whileTap={{ scale: 0.88 }} onClick={onClose} style={{ width: 44, height: 44, borderRadius: 22, padding: 0, background: 'rgba(58,31,92,0.7)', border: '1px solid var(--byalah-border)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}><IconX /></motion.button>
            <div style={{ position: 'relative', flex: 1 }}>
              <div style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#8A6A5F', display: 'flex', zIndex: 1 }}><IconSearch /></div>
              <input ref={inputRef} type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Parties, hosts, places..." className="byalah-input" style={{ paddingLeft: 46, height: 48 }} />
            </div>
          </motion.div>
          <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', padding: '14px 12px calc(env(safe-area-inset-bottom, 0px) + 20px)' }}>
            <AnimatePresence mode="wait">
              <motion.div key={q || 'all'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                {results.length === 0 && (
                  <div style={{ textAlign: 'center', color: '#8A6A5F', fontSize: 14, padding: '50px 0' }}>
                    <div style={{ fontSize: 42, marginBottom: 10 }}>🔎</div>
                    <div>{query ? ('No matches for “' + query + '”') : 'Start typing to search'}</div>
                  </div>
                )}
                <StaggerList delay={0.02}>
                  {results.map((ev) => (
                    <StaggerItem key={ev.id} className="byalah-row-card" style={{ margin: '0 8px 10px' }} onClick={() => { onClose(); setTimeout(() => nav('/event/' + ev.id), 180); }}>
                      <div className="byalah-row-cover">
                        <CoverImage eventId={ev.id} theme={ev.theme} height={68} radius={14} />
                      </div>
                      <div className="byalah-row-body">
                        <div className="byalah-row-title">{(ev.name || '').replace('[mock] ', '')}</div>
                        <div className="byalah-row-meta"><IconClock /> {fmt(ev.start)} · {ev.city_emoji} {ev.city || ev.location}</div>
                        <div className="byalah-row-sub">hosted by {ev.host_name}</div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerList>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CityPickerSheet({ open, onClose, cities, selected, onSelect }) {
  const rows = [
    { key: 'all', name: 'All cities', name_ar: 'every byalah, everywhere', emoji: null, isAll: true },
    ...((cities || []).map(c => ({ key: c.id, name: c.name, name_ar: c.name_ar, emoji: c.emoji, isAll: false }))),
  ];
  return (
    <BottomSheet open={open} onClose={onClose} title="Choose a city">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {rows.map((r, idx) => {
          const isSelected = r.isAll ? selected === 'all' : selected === r.name;
          return (
            <motion.div
              key={r.key}
              className={'byalah-sheet-row' + (isSelected ? ' active' : '')}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, type: 'spring', stiffness: 260, damping: 24 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { onSelect(r.isAll ? 'all' : r.name); onClose(); }}
            >
              <div className="byalah-sheet-row-emoji">{r.isAll ? <IconSparkle /> : r.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div>{r.name}</div>
                <div className="byalah-sheet-row-ar" dir={r.isAll ? 'ltr' : 'rtl'}>{r.name_ar}</div>
              </div>
              {isSelected && <div style={{ color: 'var(--coral-500)', fontSize: 18 }}>✓</div>}
            </motion.div>
          );
        })}
      </div>
    </BottomSheet>
  );
}

function CoverImage({ eventId, theme, coverUrl, height = 180, radius = 18, children, style }) {
  const [loaded, setLoaded] = React.useState(false);
  const bgClass = 'byalah-cover byalah-theme-' + (theme || 'warm_sky');
  const src = coverUrl || (eventId ? ('/web/image/x_byalah_event/' + eventId + '/x_cover_image') : null);
  return (
    <div className={bgClass} style={{ width: '100%', height: height, borderRadius: radius, position: 'relative', ...(style || {}) }}>
      {src && (
        <motion.img className="byalah-cover-img" src={src} alt="" loading="lazy" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 1.1 }} transition={{ duration: 0.6, ease: easeOutExpo }} onLoad={() => setLoaded(true)} onError={(e) => { e.target.style.display = 'none'; }} />
      )}
      <div className="byalah-cover-gradient" />
      {children && <div className="byalah-cover-content">{children}</div>}
    </div>
  );
}

function TabBar({ active }) {
  const tabs = [
    { key: 'home', icon: IconHome, path: '/home' },
    { key: 'create', icon: IconPlus, path: '/create', plus: true },
    { key: 'messages', icon: IconChat, path: '/messages' },
  ];
  // Attention nudge: after 5s on the page, the plus button does a brief wobble to invite a tap.
  const [shake, setShake] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setShake(true), 2000);
    return () => clearTimeout(t);
  }, []);
  const navRef = React.useRef(null);
  const tabRefs = React.useRef({});
  const [underlinePos, setUnderlinePos] = React.useState(null);

  // Measure the active (non-plus) tab's center position inside the nav and place the underline there.
  React.useLayoutEffect(() => {
    const measure = () => {
      const activeTab = tabs.find(t => t.key === active);
      if (!activeTab || activeTab.plus || !navRef.current || !tabRefs.current[active]) {
        setUnderlinePos(null);
        return;
      }
      const navRect = navRef.current.getBoundingClientRect();
      const btnRect = tabRefs.current[active].getBoundingClientRect();
      setUnderlinePos(btnRect.left - navRect.left + btnRect.width / 2);
    };
    measure();
    // Re-measure after fonts/layout settle
    const t1 = setTimeout(measure, 60);
    const t2 = setTimeout(measure, 250);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', measure); };
  }, [active]);

  return (
    <nav ref={navRef} className="byalah-tabbar" style={{ position: 'fixed', bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}>
      {tabs.map((t) => {
        const Ico = t.icon;
        const isActive = active === t.key;
        return (
          <motion.button
            key={t.key}
            ref={(el) => { if (el) tabRefs.current[t.key] = el; }}
            className={'byalah-tab' + (isActive ? ' active' : '') + (t.plus ? ' byalah-tab-plus' : '')}
            onClick={() => nav(t.path)}
            whileTap={{ scale: t.plus ? 0.94 : 0.88 }}
            whileHover={t.plus ? { y: -2, scale: 1.04 } : { y: -3 }}
            animate={t.plus && shake ? { rotate: [0, -16, 16, -14, 14, -10, 10, -6, 6, 0], scale: [1, 1.10, 1.10, 1.08, 1.08, 1.06, 1.06, 1.03, 1.03, 1], x: [0, -4, 4, -3, 3, -2, 2, -1, 1, 0] } : { rotate: 0, scale: 1, x: 0 }}
            transition={t.plus && shake ? { duration: 1.0, ease: 'easeInOut', onComplete: () => setShake(false) } : { type: 'spring', stiffness: 320, damping: 24 }}
          >
            <Ico />
          </motion.button>
        );
      })}
      {/* Single underline anchored to the nav, precisely centered on the active tab */}
      {underlinePos !== null && (
        <motion.div
          initial={false}
          animate={{ left: underlinePos - 13 }}
          transition={{ type: 'spring', stiffness: 340, damping: 28 }}
          style={{
            position: 'absolute',
            bottom: 8,
            width: 26,
            height: 3,
            borderRadius: 2,
            background: 'var(--coral-500)',
            boxShadow: '0 0 12px rgba(255,46,147,0.6)',
            pointerEvents: 'none',
          }}
        />
      )}
    </nav>
  );
}
