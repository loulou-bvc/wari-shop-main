import { useTranslation } from 'react-i18next';
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const languages = [
    { code: 'fr', label: '🇫🇷' },
    { code: 'en', label: '🇬🇧' },
    { code: 'es', label: '🇪🇸' },
];

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const ref = useRef();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('locale', lng);
        setOpen(false);
    };

    // Click outside handler
    useEffect(() => {
        function handleClickOutside(event) {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative ml-4" ref={ref}> {/* 👈 Ajout du margin à gauche */}
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 text-gray-700 text-lg hover:shadow-md hover:bg-gray-100 px-2 py-1 rounded-md transition mx-2"
            >
                {languages.find((l) => l.code === i18n.language)?.label || '🌐'}
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="absolute right-0 mt-2 w-24 bg-white rounded shadow-lg ring-1 ring-gray-300 text-center z-50"
                    >
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => changeLanguage(lang.code)}
                                className="block w-full px-4 py-2 text-sm hover:bg-gray-100"
                            >
                                {lang.label}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
