
'use client';

import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import en from '@/locales/en.json';
import te from '@/locales/te.json';
import hi from '@/locales/hi.json';
import ur from '@/locales/ur.json';

export const languages = [
    { code: 'en', name: 'English' },
    { code: 'te', name: 'Telugu' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ur', name: 'Urdu' },
];

const translations: Record<string, Record<string, string>> = {
    en,
    te,
    hi,
    ur
};

interface LanguageContextType {
    language: string;
    setLanguage: (language: string) => void;
    t: (key: string) => string;
    translateName: (key: string, fallback: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState('en');

    const t = (key: string): string => {
        return translations[language]?.[key] || translations['en'][key] || key;
    };

    // Names are stored twice: a translation key (for seed accounts) and a
    // plain name (for accounts that signed up at runtime). Fall back to the
    // plain name when the key has no translation entry.
    const translateName = (key: string, fallback: string): string => {
        const translated = t(key);
        return translated === key ? fallback : translated;
    };

    const value = useMemo(() => ({
        language,
        setLanguage,
        t,
        translateName,
    }), [language]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage(): LanguageContextType {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
