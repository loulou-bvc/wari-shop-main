import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import de tes traductions
import fr from './locales/fr/translation.json';
import en from './locales/en/translation.json';
import en from './locales/es/translation.json';

i18n
    .use(LanguageDetector) // Détecte la langue du navigateur / localStorage
    .use(initReactI18next)  // Connecte i18next à React
    .init({
        resources: {
            fr: { translation: fr },
            en: { translation: en },
            es: { translation: es }
        },
        fallbackLng: 'fr',
        debug: true, // tu peux mettre false en prod
        interpolation: {
            escapeValue: false, // React fait déjà l'escape
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage']
        }
    });

export default i18n;
