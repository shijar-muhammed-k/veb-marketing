import { getLanguage } from '../lib/language';
import LanguageToggle from './LanguageToggle';

export default function Navbar({ lang,
  loginUrl = import.meta.env.VITE_LOGIN_URL || 'https://app.vebqatar.com/login'
}) {
  const { t } = getLanguage(lang);

  return (
    <nav>
      <div className="nav-inner">
        <a
          className="nav-logo"
          href={`/${lang}`}
          aria-label="VEB Home"
        >
          <img src="/assets/veb-logo.svg" alt="VEB Logo" className="nav-logo-img" />
        </a>

        <ul className="nav-links">
          <li>
            <a href={`/${lang}#home`}>
              {t.nav.home}
            </a>
          </li>
          <li>
            <a href={`/${lang}#about`}>
              {t.nav.about}
            </a>
          </li>
          <li>
            <a href={`/${lang}#features`}>
              {t.nav.features}
            </a>
          </li>
          <li>
            <a href={`/${lang}#services`}>
              {t.nav.solutions}
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <LanguageToggle lang={lang} />

          <a
            className="btn btn-outline nav-btn nav-btn-login"
            href={loginUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.nav.login}
          </a>
          <a
            className="btn btn-dark nav-btn nav-btn-contact"
            href={`/${lang}#contact`}
          >
            {t.nav.contactUs}
          </a>
        </div>
      </div>
    </nav>
  );
}
