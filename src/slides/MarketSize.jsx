import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Sources from '../components/Sources.jsx';
import { Tag } from '../components/EvidenceTag.jsx';
import s from './MarketSize.module.css';

// Slide 6 (cs6971-final-pitch): TAM, SAM and SOM. Nested circles drawn to
// scale by journeys (area), bottom-aligned; one row per level on the right.
// SOM is the slide's one orange element.
const SIZE = 600;
const PILL = { tam: s.pillTam, sam: s.pillSam, som: s.pillSom };
const R = 290;

export default function MarketSize({ slide, active }) {
  const [tam, sam, som] = slide.sizes;
  const r = (lvl) => R * Math.sqrt(lvl.journeys / tam.journeys);
  const bottom = SIZE - 6;
  const circles = [
    { lvl: tam, r: r(tam), cy: bottom - r(tam), cls: s.tam },
    { lvl: sam, r: r(sam), cy: bottom - r(sam) - 10, cls: s.sam },
    { lvl: som, r: r(som), cy: bottom - r(som) - 22, cls: s.som },
  ];
  return (
    <Slide slide={slide} active={active}>
      <div className={s.wrap}>
        <Headline>{slide.headline}</Headline>
        <div className={s.grid}>
          <figure className={s.figure}>
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} role="img" aria-label="TAM, SAM and SOM as nested circles, drawn to scale by journeys">
              {circles.map((c) => (
                <circle key={c.lvl.key} className={c.cls} cx={SIZE / 2} cy={c.cy} r={c.r} />
              ))}
              <text className={s.cLabel} x={SIZE / 2} y={circles[0].cy - circles[0].r + 62} textAnchor="middle">
                TAM
              </text>
              <text className={`${s.cLabel} ${s.onTeal}`} x={SIZE / 2} y={circles[1].cy - circles[1].r + 58} textAnchor="middle">
                SAM
              </text>
              <text className={`${s.cLabel} ${s.small}`} x={SIZE / 2} y={circles[2].cy + 10} textAnchor="middle">
                SOM
              </text>
            </svg>
            <figcaption className={s.scale}>{slide.scaleNote}</figcaption>
          </figure>
          <div className={s.right}>
            <dl className={s.rows}>
              {slide.sizes.map((lvl) => (
                <div key={lvl.key} className={s.row}>
                  <dt className={s.rowHead}>
                    <span className={`${s.pill} ${PILL[lvl.key]}`}>{lvl.name}</span>
                    <span className={s.value}>{lvl.value}</span>
                  </dt>
                  <dd className={s.label}>
                    {lvl.label} <Tag tag={lvl.tag} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className={s.who}>{slide.who}</p>
          </div>
        </div>
        <Sources items={slide.sources} className={s.sources} />
      </div>
    </Slide>
  );
}
