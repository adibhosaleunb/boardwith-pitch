import { Check, X, Minus } from 'lucide-react';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Sources from '../components/Sources.jsx';
import s from './Compare.module.css';

// Slide 7 (cs6971-final-pitch): the course's feature comparison. Our column
// is highlighted; every other option keeps its strengths on the table.
const MARKS = {
  y: { Icon: Check, label: 'Yes', cls: s.yes },
  n: { Icon: X, label: 'No', cls: s.no },
  s: { Icon: Minus, label: 'Sometimes', cls: s.some },
};

function Mark({ m }) {
  const { Icon, label, cls } = MARKS[m];
  return (
    <>
      <Icon className={cls} size={m === 'y' ? 46 : 40} strokeWidth={m === 'y' ? 3 : 2.5} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </>
  );
}

export default function Compare({ slide, active }) {
  const { options, features } = slide;
  return (
    <Slide slide={slide} active={active}>
      <div className={s.wrap}>
        <Headline>{slide.headline}</Headline>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col" className={s.corner}>
                <span className="sr-only">Feature</span>
              </th>
              {options.map((o) => (
                <th key={o.name} scope="col" className={o.us ? s.usHead : s.optHead}>
                  {o.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr key={f.name}>
                <th scope="row" className={s.feature}>
                  {f.name}
                </th>
                {[...f.marks].map((m, i) => (
                  <td key={options[i].name} className={options[i].us ? s.us : ''}>
                    <Mark m={m} />
                  </td>
                ))}
              </tr>
            ))}
            <tr className={s.costRow}>
              <th scope="row" className={s.feature}>
                Cost
              </th>
              {options.map((o) => (
                <td key={o.name} className={o.us ? `${s.us} ${s.usLast}` : ''}>
                  {o.cost}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
        <div className={s.foot}>
          <p className={s.legend}>
            <Minus className={s.some} size={28} strokeWidth={2.5} aria-hidden="true" /> {slide.legend}
          </p>
          {slide.note ? <p className={s.note}>{slide.note}</p> : null}
        </div>
        <Sources items={slide.sources} className={s.sources} />
      </div>
    </Slide>
  );
}
