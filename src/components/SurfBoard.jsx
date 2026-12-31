// The surfer's board on its own, used as a floating decoration.
export default function SurfBoard({ className = '' }) {
  return (
    <span className={`surfboard ${className}`} aria-hidden="true">
      <span className="surfboard-wake" />
      <img src="/images/surfboard.webp" alt="" width="640" height="100" loading="lazy" decoding="async" draggable="false" />
    </span>
  );
}
