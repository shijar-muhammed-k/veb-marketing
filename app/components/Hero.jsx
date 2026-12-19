import React from 'react';
import { getLanguage } from '../lib/language';

export default function Hero({ lang }) {
  const { t } = getLanguage(lang);
  return (
    <header className="hero" id="home">
      <img
        className="hero-bg-img"
        src={t.hero.bgImag}
        alt={t.hero.bgImgAlt}
      />
      <div className="hero-wrap">
        <div className="hero-content">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.description}</p>
          <div className="btns">
            <a className="btn btn-teal" href="#services">
              {t.hero.seePortfolio}
            </a>
            <a
              className="btn btn-dark"
              href="#contact"
            >
              {t.hero.contactUs}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
