import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Waterfall from '../components/Waterfall.jsx';
import { Tag } from '../components/EvidenceTag.jsx';
import Sources from '../components/Sources.jsx';
import Rich from '../components/Rich.jsx';
import BreakEvenChart from '../components/BreakEvenChart.jsx';
import typo from '../styles/type.module.css';
import s from './BusinessModel.module.css';

export default function BusinessModel({ slide, active }) {
  return (
    <Slide slide={slide} active={active}>
      <Headline>{slide.headline}</Headline>
      {slide.sub ? <p className={`${typo.sub} ${s.sub}`}>{slide.sub}</p> : null}
      <div className={s.grid}>
        <div>
          <Waterfall {...slide.waterfall} />
          {slide.under ? (
            <p className={s.under}>
              <Rich text={slide.under} />
            </p>
          ) : null}
        </div>
        <div className={`${s.levers} ${slide.leversTitle ? s.titled : ''} ${slide.breakEven ? s.withChart : ''}`}>
          {slide.leversTitle ? <h3 className={s.leversTitle}>{slide.leversTitle}</h3> : null}
          {slide.breakEven ? (
            <section className={s.breakEven} aria-label={slide.breakEven.title}>
              <h3 className={s.projTitle}>
                {slide.breakEven.title} <Tag tag={slide.breakEven.tag} />
              </h3>
              <BreakEvenChart {...slide.breakEven} />
            </section>
          ) : null}
          {(slide.levers ?? []).map((l) => (
            <div key={l.value} className={s.lever}>
              <p className={typo.medNum}>{l.value}</p>
              <p className={s.leverLabel}>
                {l.label} <Tag tag={l.tag} />
              </p>
            </div>
          ))}
          {slide.conservative ? <p className={s.conservative}>{slide.conservative}</p> : null}
          {slide.projection ? (
            <section className={s.projection} aria-label={slide.projection.title}>
              <h3 className={s.projTitle}>
                {slide.projection.title} <Tag tag={slide.projection.tag} />
              </h3>
              <table className={s.projTable}>
                <thead>
                  <tr>
                    <th scope="col"><span className={s.srOnly}>Year</span></th>
                    <th scope="col">{slide.projection.columns.journeys}</th>
                    <th scope="col">{slide.projection.columns.revenue}</th>
                  </tr>
                </thead>
                <tbody>
                  {slide.projection.rows.map((r) => (
                    <tr key={r.year}>
                      <th scope="row">
                        <span className={s.projYear}>{r.year}</span>
                        <span className={s.projWhere}>{r.where}</span>
                      </th>
                      <td>{r.journeys}</td>
                      <td>{r.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {slide.projection.note ? (
                <p className={s.projNote}>
                  {slide.projection.note} <Tag tag={slide.projection.noteTag} />
                </p>
              ) : null}
            </section>
          ) : null}
        </div>
      </div>
      <div className={s.foot}>
        {slide.caption ? <p className={typo.caption}>{slide.caption}</p> : null}
        <Sources items={slide.sources} />
      </div>
    </Slide>
  );
}
