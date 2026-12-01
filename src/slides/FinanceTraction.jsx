import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Waterfall from '../components/Waterfall.jsx';
import { Tag } from '../components/EvidenceTag.jsx';
import Sources from '../components/Sources.jsx';
import Rich from '../components/Rich.jsx';
import typo from '../styles/type.module.css';
import bm from './BusinessModel.module.css';
import s from './FinanceTraction.module.css';

// Slide 10 (cs6971-final-pitch): finance / traction. Dashboard numbers across
// the top; one trip's money (left) with break-even under it; the lever and
// the three-year forecast (right).
export default function FinanceTraction({ slide, active }) {
  const { traction, projection, lever } = slide;
  return (
    <Slide slide={slide} active={active}>
      <div className={s.wrap}>
        <Headline>{slide.headline}</Headline>
        <section className={s.traction} aria-label={traction.title}>
          <h3 className={s.tTitle}>{traction.title}</h3>
          <dl className={s.tRow}>
            {traction.numbers.map((n) => (
              <div key={n.label}>
                <dt className={s.tFig}>{n.value}</dt>
                <dd className={s.tLabel}>{n.label}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className={s.grid}>
          <div>
            <div className={s.wf}>
              <Waterfall {...slide.waterfall} />
            </div>
            <p className={s.under}>
              <Rich text={slide.under} />
            </p>
          </div>
          <div className={s.right}>
            <div className={bm.lever}>
              <p className={typo.medNum}>{lever.value}</p>
              <p className={s.leverLabel}>
                {lever.label} <Tag tag={lever.tag} />
              </p>
            </div>
            <section className={bm.projection} aria-label={projection.title}>
              <h3 className={bm.projTitle}>
                {projection.title} <Tag tag={projection.tag} />
              </h3>
              <table className={bm.projTable}>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className={bm.srOnly}>Year</span>
                    </th>
                    <th scope="col">{projection.columns.journeys}</th>
                    <th scope="col">{projection.columns.revenue}</th>
                  </tr>
                </thead>
                <tbody>
                  {projection.rows.map((r) => (
                    <tr key={r.year}>
                      <th scope="row">
                        <span className={bm.projYear}>{r.year}</span>
                        <span className={bm.projWhere}>{r.where}</span>
                      </th>
                      <td>{r.journeys}</td>
                      <td>{r.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </div>
        <Sources items={slide.sources} className={s.sources} />
      </div>
    </Slide>
  );
}
