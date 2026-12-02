import { Plane, ScanFace, Code, GraduationCap, Building2 } from 'lucide-react';
import { team } from '../data/startupData.js';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import WindowFrame from '../components/WindowFrame.jsx';
import Sources from '../components/Sources.jsx';
import s from './Founder.module.css';

const ICONS = { plane: Plane, id: ScanFace, code: Code, research: GraduationCap };

// Slide 8 on cs6971-final-pitch-solo: the course team is the founder alone.
// His photo in the window frame (left); his name, then four reasons he is the
// right person to build this, each tied to the problem (right); who supports
// the venture along the bottom.
export default function Founder({ slide, active }) {
  const me = team[0];
  return (
    <Slide slide={slide} active={active}>
      <Headline>{slide.headline}</Headline>
      <div className={s.grid}>
        <div className={s.photo}>
          <WindowFrame
            size="small"
            image={{ src: me.photo, alt: me.name, position: '50% 20%' }}
            eager={false}
            fallback={<div className={s.initials}>{me.initials}</div>}
          />
        </div>
        <div>
          <p className={s.name}>{me.name}</p>
          <p className={s.role}>{slide.founderRole}</p>
          <ul className={s.proofs}>
            {slide.proofs.map((p) => {
              const Icon = ICONS[p.icon];
              return (
                <li key={p.title} className={s.proof}>
                  <span className={s.badge} aria-hidden="true">
                    <Icon size={36} strokeWidth={2} />
                  </span>
                  <span>
                    <span className={s.title}>{p.title}</span>
                    <span className={s.detail}>{p.detail}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className={s.bottom}>
        <p className={s.support}>
          <Building2 className={s.icon} size={34} strokeWidth={2} aria-hidden="true" />
          <span>
            <strong className={s.supportTitle}>{slide.supportTitle}:</strong> {slide.support}
          </span>
        </p>
        <Sources items={slide.sources} />
      </div>
    </Slide>
  );
}
