import React, { createContext, useState, useEffect } from "react";
import { i18n } from "@lingui/core";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const defaultLang = localStorage.getItem("lang") || "fr";
    const [language, setLanguage] = useState(defaultLang);

    useEffect(() => {
        const loadMessages = async (locale) => {
            try {
                const messages = await import(`@/locales/${locale}/messages.js`);
                i18n.load(locale, messages.default);
                i18n.activate(locale);
            } catch (error) {
                console.error("Erreur chargement langue :", locale, error);
            }
        };

        loadMessages(language);
    }, [language]);

    const switchLanguage = (lang) => {
        localStorage.setItem("lang", lang);
        setLanguage(lang);
    };

    return (
        <LanguageContext.Provider value={{ language, switchLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};
