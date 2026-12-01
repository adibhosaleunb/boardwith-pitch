import { company } from '../data/startupData.js';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Lockup from '../components/Lockup.jsx';
import Sources from '../components/Sources.jsx';
import a from './Ask.module.css';
import c from './Close.module.css';
import s from './Roadmap.module.css';

// Slide 10 (cs6971-final-pitch), on teal: traction and a dated road map
// (left); the ask, what it pays for and what this room can give (right);
// the close, logo and contact along the bottom. C$75,000 is the one orange
// element.
export default function Roadmap({ slide, active }) {
  const { where, ask } = slide;
  return (
    <Slide slide={slide} active={active} theme="teal">
      <Headline size="ask" className={a.headline}>
        {slide.headline}
      </Headline>
      <div className={`${a.cols} ${s.cols}`}>
        <section className={a.col} aria-label={where.title}>
          <h3 className={a.colTitle}>{where.title}</h3>
          <dl className={c.numbers}>
            {where.numbers.map((n) => (
              <div key={n.label}>
                <dt className={`${c.figure} ${s.figure}`}>{n.value}</dt>
                <dd className={c.figLabel}>{n.label}</dd>
              </div>
            ))}
          </dl>
          <ol className={s.road}>
            {where.road.map((r) => (
              <li key={r.when} className={r.done ? s.done : s.next}>
                <span className={s.dot} aria-hidden="true" />
                <span className={s.when}>{r.when}</span>
                <span className={s.what}>
                  {r.what}
                  <span className="sr-only">{r.done ? ' (done)' : ' (next)'}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
        <section className={a.col} aria-label={ask.title}>
          <h3 className={a.colTitle}>{ask.title}</h3>
          <p className={`${a.askValue} ${s.askValue}`}>{ask.value}</p>
          <p className={`${a.instrument} ${s.instrument}`}>{ask.instrument}</p>
          <h3 className={`${a.colTitle} ${s.subTitle}`}>{ask.roomTitle}</h3>
          <ul className={`${c.room} ${s.room}`}>
            {ask.room.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className={`${a.colTitle} ${s.subTitle}`}>{ask.helpTitle}</h3>
          <p className={s.help}>{ask.help}</p>
        </section>
      </div>
      <div className={a.bottom}>
        <p className={a.close}>{slide.close}</p>
        <div className={a.footer}>
          <Lockup width={220} eager={false} />
          <span>{company.email}</span>
          <span>{company.website}</span>
          <Sources items={slide.sources} className={a.sources} />
        </div>
      </div>
    </Slide>
  );
}
