import { translations } from '../translations/translations';

export function getLanguage(lang) {
    return {
        lang: lang,
        isRTL: lang === 'ar',
        t: translations[lang]
    };
}