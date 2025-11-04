// languages/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import nl from './nl.json';
import es from './es.json';

i18n.use(initReactI18next).init({
    compatibilityJSON: 'v3',
    lng: 'en', // default taal
    fallbackLng: 'en',
    resources: {
        en: { translation: en },
        nl: { translation: nl },
        es: { translation: es },
    },
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
