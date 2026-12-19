import { getLanguage } from '../../lib/language';
import HomePage from '../../pages/HomePage';
import ContactModalRoute from '../../components/ContactModalRoute';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { t } = getLanguage(lang);

  return {
    title: t.meta.contactTitle || t.meta.title,
    description: t.meta.description,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function ContactUsPage({ params }) {
  const { lang } = await params;

  return (
    <>
      <HomePage lang={params} />
      <ContactModalRoute lang={lang} />
    </>
  );
}
