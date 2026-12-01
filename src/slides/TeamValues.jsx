import { Building2 } from 'lucide-react';
import { team } from '../data/startupData.js';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import TeamMember from '../components/TeamMember.jsx';
import Sources from '../components/Sources.jsx';
import s from './TeamValues.module.css';

// Slide 8 (cs6971-final-pitch): the three founders with photos, roles and a
// first line that ties each to the problem; who supports us along the bottom.
export default function TeamValues({ slide, active }) {
  return (
    <Slide slide={slide} active={active}>
      <Headline>{slide.headline}</Headline>
      <div className={s.people}>
        {team.map((p) => (
          <TeamMember key={p.name} person={p} />
        ))}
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
