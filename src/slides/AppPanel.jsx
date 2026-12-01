import SafeImage from '../components/SafeImage.jsx';
import s from './AppPanel.module.css';

// The solution slide's right half when three app screens are supplied
// (`slide.app.items[].src`, portrait phone exports from Figma).
export const appReady = (app) => Boolean(app?.items?.length) && app.items.every((i) => i.src);

export default function AppPanel({ app }) {
  return (
    <section className={s.panel} aria-label={app.title}>
      <h3 className={s.title}>{app.title}</h3>
      <ul className={s.items}>
        {app.items.map((item) => (
          <li key={item.caption} className={s.item}>
            <div className={s.phone}>
              <SafeImage src={item.src} alt={item.alt} className={s.img} />
            </div>
            <p className={s.caption}>{item.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
