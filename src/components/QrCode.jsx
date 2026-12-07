import s from './QrCode.module.css';

// QR code for https://boardwith.com (version 2, error correction M, 25 × 25
// modules), drawn as one SVG path so it stays sharp on a projector and in the
// PDF. Generated with segno; regenerate the path if the address changes.
const MODULES = 25;
const QUIET = 3; // light margin, in modules, so phones find the edges on teal
const PATH =
  'M0 0h7v1h-7zM8 0h1v1h-1zM14 0h1v1h-1zM16 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM12 1h3v1h-3zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM13 2h4v1h-4zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM11 3h1v1h-1zM13 3h3v1h-3zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h6v1h-6zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h4v1h-4zM13 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM11 7h2v1h-2zM14 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM12 8h1v1h-1zM15 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM2 9h3v1h-3zM7 9h1v1h-1zM9 9h3v1h-3zM13 9h1v1h-1zM15 9h2v1h-2zM18 9h2v1h-2zM21 9h1v1h-1zM23 9h2v1h-2zM0 10h1v1h-1zM4 10h3v1h-3zM8 10h2v1h-2zM12 10h1v1h-1zM15 10h1v1h-1zM19 10h1v1h-1zM21 10h2v1h-2zM24 10h1v1h-1zM0 11h2v1h-2zM4 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM17 11h2v1h-2zM21 11h1v1h-1zM0 12h5v1h-5zM6 12h1v1h-1zM9 12h3v1h-3zM16 12h1v1h-1zM18 12h2v1h-2zM24 12h1v1h-1zM5 13h1v1h-1zM8 13h3v1h-3zM13 13h1v1h-1zM15 13h2v1h-2zM18 13h2v1h-2zM23 13h2v1h-2zM0 14h3v1h-3zM4 14h4v1h-4zM9 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM15 14h1v1h-1zM17 14h2v1h-2zM21 14h2v1h-2zM24 14h1v1h-1zM2 15h1v1h-1zM4 15h1v1h-1zM8 15h1v1h-1zM10 15h1v1h-1zM14 15h4v1h-4zM19 15h3v1h-3zM0 16h2v1h-2zM5 16h2v1h-2zM8 16h13v1h-13zM23 16h1v1h-1zM8 17h1v1h-1zM12 17h1v1h-1zM15 17h2v1h-2zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h3v1h-3zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM11 19h2v1h-2zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM9 20h2v1h-2zM13 20h8v1h-8zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM9 21h2v1h-2zM13 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM11 22h1v1h-1zM16 22h1v1h-1zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM13 23h1v1h-1zM16 23h1v1h-1zM19 23h2v1h-2zM0 24h7v1h-7zM8 24h1v1h-1zM11 24h3v1h-3zM16 24h2v1h-2zM21 24h1v1h-1zM24 24h1v1h-1z';

export default function QrCode({ href, label, size = 232 }) {
  const box = MODULES + QUIET * 2;
  return (
    <a className={s.qr} href={href} aria-label={label}>
      <svg
        width={size}
        height={size}
        viewBox={`${-QUIET} ${-QUIET} ${box} ${box}`}
        shapeRendering="crispEdges"
        role="img"
        aria-hidden="true"
      >
        <rect x={-QUIET} y={-QUIET} width={box} height={box} rx="1.2" className={s.paper} />
        <path d={PATH} className={s.ink} />
      </svg>
    </a>
  );
}
