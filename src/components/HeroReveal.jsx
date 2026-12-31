import { useRef, useState } from 'react';

// Extrusion depth: identical flat slices stacked behind the face (one shared image).
const SLICES = Array.from({ length: 12 }, (_, i) => i + 1);

export default function HeroReveal() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 52, y: 58, active: false });

  const updatePos = (clientX, clientY) => {
    const r = ref.current.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    const y = ((clientY - r.top) / r.height) * 100;
    setPos({ x, y, active: true });
  };

  const onMove = (e) => updatePos(e.clientX, e.clientY);
  const onTouch = (e) => {
    const t = e.touches[0];
    if (t) updatePos(t.clientX, t.clientY);
  };

  const onLeave = () => setPos((p) => ({ ...p, x: 52, y: 58, active: false }));

  const radius = pos.active ? 115 : 0;

  return (
    <div
      ref={ref}
      className={`hero-reveal ${pos.active ? 'is-active' : ''}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onTouchStart={onTouch}
      onTouchMove={onTouch}
      onTouchEnd={onLeave}
      style={{ '--rx': `${pos.x}%`, '--ry': `${pos.y}%`, '--rr': `${radius}px` }}
    >
      <span className="surfer-shadow" aria-hidden="true" />
      <div className="surfer3d">
        {SLICES.map((z) => (
          <img key={z} src="/images/surfer-side.webp" alt="" className="surfer-slice" style={{ '--z': z }} draggable="false" />
        ))}
        <img src="/images/surfer-face.webp" alt="Silver Surfer" className="hero-reveal-base" fetchPriority="high" draggable="false" />
      </div>
      <div className="hero-reveal-layer" aria-hidden="true">
        <div className="hero-reveal-circle" />
        <img
          src="/images/surfer-silhouette.webp"
          alt=""
          className="hero-reveal-chrome"
          draggable="false"
        />
      </div>
      <div className="hero-reveal-ring" aria-hidden="true" />
    </div>
  );
}
