import { UserPlus, ScanFace, Route, LockKeyhole } from 'lucide-react';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Sources from '../components/Sources.jsx';
import SafeImage from '../components/SafeImage.jsx';
import EvidenceTag from '../components/EvidenceTag.jsx';
import s from './Prototype.module.css';

const ICONS = { signup: UserPlus, id: ScanFace, match: Route, deposit: LockKeyhole };

// Slide 5 (cs6971-final-pitch): the pilot as it runs today, in four steps,
// each with its status; then the course's "tests, insights, next" strip.
// A step's `shot` (a screenshot in public/images/) replaces its icon tile.
export default function Prototype({ slide, active }) {
  return (
    <Slide slide={slide} active={active}>
      <div className={s.wrap}>
        <Headline>{slide.headline}</Headline>
        <ol className={s.steps}>
          {slide.steps.map((step, i) => {
            const Icon = ICONS[step.icon];
            const live = step.status.startsWith('Live');
            return (
              <li key={step.title} className={s.step}>
                <div className={s.rail}>
                  <span className={s.num} aria-hidden="true">
                    {i + 1}
                  </span>
                </div>
                <div className={s.tile}>
                  {step.shot ? (
                    <SafeImage src={step.shot} alt={step.title} className={s.shot} />
                  ) : (
                    <Icon className={s.icon} size={76} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </div>
                <p className={s.title}>{step.title}</p>
                <p className={s.detail}>{step.detail}</p>
                <p className={s.status}>
                  <EvidenceTag kind={live ? 'evidence' : 'plan'} text={step.status} />
                </p>
              </li>
            );
          })}
        </ol>
        <dl className={s.loop}>
          {slide.loop.map((l) => (
            <div key={l.title}>
              <dt className={s.loopTitle}>{l.title}</dt>
              <dd className={s.loopText}>{l.text}</dd>
            </div>
          ))}
        </dl>
        <Sources items={slide.sources} className={s.sources} />
      </div>
    </Slide>
  );
}
