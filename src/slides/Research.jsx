import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Sources from '../components/Sources.jsx';
import typo from '../styles/type.module.css';
import s from './Research.module.css';

// Slide 3 (cs6971-final-pitch): the research behind the problem. Three survey
// numbers across the top; what we heard (left) and what we changed (right).
export default function Research({ slide, active }) {
  const { stats, heard, changed } = slide;
  return (
    <Slide slide={slide} active={active}>
      <div className={s.wrap}>
        <Headline>{slide.headline}</Headline>
        {slide.sub ? <p className={`${typo.sub} ${s.sub}`}>{slide.sub}</p> : null}
        <dl className={s.stats}>
          {stats.map((st) => (
            <div key={st.value} className={s.stat}>
              <dt className={s.figure}>
                {st.value.replace('%', '')}
                <span className={s.pct}>%</span>
              </dt>
              <dd className={s.label}>{st.label}</dd>
            </div>
          ))}
        </dl>
        <div className={s.cols}>
          <section aria-label={heard.title}>
            <h3 className={s.colTitle}>{heard.title}</h3>
            <ul className={s.quotes}>
              {heard.quotes.map((q) => (
                <li key={q.text}>
                  <blockquote className={`${typo.quote} ${s.quote}`}>“{q.text}”</blockquote>
                  <p className={s.by}>{q.by}</p>
                </li>
              ))}
            </ul>
          </section>
          <section aria-label={changed.title}>
            <h3 className={s.colTitle}>{changed.title}</h3>
            <ul className={s.changes}>
              {changed.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
        <Sources items={slide.sources} className={s.sources} />
      </div>
    </Slide>
  );
}
