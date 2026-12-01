import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import typo from '../styles/type.module.css';
import s from './Hook.module.css';

// Slide 2 (cs6971-final-pitch): the hook. The founder's mother's first solo
// trip, Fredericton to Indore: dashed flights between five airports, and
// Dubai (where a stranger helped) as the slide's one orange point.
const W = 1680;
const H = 190;
const Y = 150;

function Arc({ from, to }) {
  const mid = (from + to) / 2;
  const top = Y - 120;
  const apex = (Y + 2 * top + Y) / 4;
  return (
    <g>
      <path className={s.arc} d={`M${from} ${Y} Q${mid} ${top} ${to} ${Y}`} />
      <g transform={`translate(${mid} ${apex})`} className={s.plane}>
        <path d="M-22 0L14 -3.5L24 0L14 3.5Z" />
        <path d="M-2 -2.5L-12 -17L-6 -17L9 -2.5Z" />
        <path d="M-2 2.5L-12 17L-6 17L9 2.5Z" />
        <path d="M-19 -1L-25 -9L-21 -9L-14 -1Z" />
      </g>
    </g>
  );
}

export default function Hook({ slide, active }) {
  const { stops } = slide;
  const col = W / stops.length;
  const xs = stops.map((_, i) => col * i + col / 2);
  return (
    <Slide slide={slide} active={active}>
      <div className={s.wrap}>
        <Headline>{slide.headline}</Headline>
        {slide.sub ? <p className={`${typo.sub} ${s.sub}`}>{slide.sub}</p> : null}
        <div className={s.route}>
          <svg className={s.svg} viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
            {xs.slice(0, -1).map((x, i) => (
              <Arc key={x} from={x + 34} to={xs[i + 1] - 34} />
            ))}
            {xs.map((x, i) => (
              <circle key={x} className={stops[i].hot ? s.hotNode : s.node} cx={x} cy={Y} r={stops[i].hot ? 26 : 18} />
            ))}
          </svg>
          <ol className={s.stops}>
            {stops.map((st) => (
              <li key={st.code} className={st.hot ? s.hot : ''}>
                <p className={s.code}>
                  {st.code} <span className={s.city}>{st.city}</span>
                </p>
                <p className={s.note}>{st.note}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className={s.line}>{slide.line}</p>
      </div>
    </Slide>
  );
}
