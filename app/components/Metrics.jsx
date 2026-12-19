import { getLanguage } from '../lib/language';

export default function Metrics({ lang }) {
  const { t } = getLanguage(lang);

  return (
    <section className="sec">
      <div className="wrap">
        <span className="pill">{t.metrics.pill}</span>
        <h2 className="sec-title">{t.metrics.title}</h2>
        <div className="stats-bar">
          {t.metrics.items.map((item, index) => (
            <div className="stats-col" key={index}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
