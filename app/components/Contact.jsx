import ContactForm from './ContactForm';
import { getLanguage } from '../lib/language';

export default function Contact({ lang }) {
  const { t } = getLanguage(lang);

  return (
    <section className="sec" id="contact" style={{ paddingTop: '30px', paddingBottom: '40px' }}>
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-img-wrap">
            <img
              className="contact-img"
              src="/extracted_assets/image22_14_197.jpeg"
              alt={t.contact.imgAlt}
            />
          </div>
          <div className="contact-form-wrap">
            <h2>{t.contact.title}</h2>
            <p>{t.contact.description}</p>
            <ContactForm lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
