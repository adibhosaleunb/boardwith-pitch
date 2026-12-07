import { company, images } from '../data/startupData.js';
import Slide from '../components/Slide.jsx';
import Headline from '../components/Headline.jsx';
import Lockup from '../components/Lockup.jsx';
import WindowFrame from '../components/WindowFrame.jsx';
import QrCode from '../components/QrCode.jsx';
import typo from '../styles/type.module.css';
import s from './Cover.module.css';
import c from './Closing.module.css';

// Slide 11 (cs6971-final-pitch): the close. The course asks for the company
// name and logo again, current contact details and a strong last line. It
// mirrors the cover, but the window now shows the mother with her companion,
// and a QR code beside the contact details opens boardwith.com.
export default function Closing({ slide, active }) {
  return (
    <Slide slide={slide} active={active} theme="teal" className={s.slide}>
      <div className={s.text}>
        <Lockup width={440} />
        <Headline as="h2" size="hero" className={s.hero}>
          {slide.headline}
        </Headline>
        {slide.sub ? <p className={`${typo.sub} ${s.sub} ${c.close}`}>{slide.sub}</p> : null}
        <div className={`${s.contact} ${c.contactRow}`}>
          <div className={typo.body}>
            <p>
              <span className={typo.name}>{company.founder.name}</span>, {company.founder.title}
            </p>
            <p>{company.email}</p>
            <p>{company.website}</p>
          </div>
          <div className={c.qr}>
            <QrCode href={`https://${company.website}`} label={`Open ${company.website}`} />
          </div>
        </div>
      </div>
      <div className={s.window}>
        <WindowFrame image={{ ...images.solution, position: '46% 50%' }} eager={false} />
      </div>
    </Slide>
  );
}
