import { company } from '../data/startupData.js';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Lockup from '../components/Lockup.jsx';
import Sources from '../components/Sources.jsx';
import a from './Ask.module.css';
import c from './Close.module.css';
import s from './AskWrap.module.css';

// Slide 11 (cs6971-final-pitch), on teal: ask and wrap-up. What the seed round
// will see, and a twelve-month runway bar (left); the ask, what it pays for
// and what this room can give (right); the close, logo and contact along the
// bottom. C$75,000 is the one orange element.
const RUNWAY = [
  { at: 0, when: 'Now', what: 'Round closes' },
  { at: 50, when: 'Month 6', what: '10 pilot trips' },
  { at: 100, when: 'Month 12', what: 'Seed round' },
];

export default function AskWrap({ slide, active }) {
  const { seed, ask } = slide;
  return (
    <Slide slide={slide} active={active} theme="teal">
      <Headline size="ask" className={a.headline}>
        {slide.headline}
      </Headline>
      <div className={`${a.cols} ${s.cols}`}>
        <section className={a.col} aria-label={seed.title}>
          <h3 className={a.colTitle}>{seed.title}</h3>
          <ul className={`${c.room} ${s.seed}`}>
            {seed.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className={s.runway} aria-label="Twelve months of runway: now, month 6, month 12">
            <div className={s.track} />
            {RUNWAY.map((r, i) => (
              <div
                key={r.when}
                className={`${s.mark} ${i === 0 ? s.first : ''} ${i === RUNWAY.length - 1 ? s.last : ''}`}
                style={{ left: `${r.at}%` }}
              >
                <span className={s.tick} aria-hidden="true" />
                <p className={s.rWhen}>{r.when}</p>
                <p className={s.rWhat}>{r.what}</p>
              </div>
            ))}
          </div>
        </section>
        <section className={a.col} aria-label={ask.title}>
          <h3 className={a.colTitle}>{ask.title}</h3>
          <p className={`${a.askValue} ${s.askValue}`}>{ask.value}</p>
          <p className={`${a.instrument} ${s.instrument}`}>{ask.instrument}</p>
          <h3 className={`${a.colTitle} ${s.subTitle}`}>{ask.fundsTitle}</h3>
          <dl className={s.funds}>
            {ask.funds.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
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
