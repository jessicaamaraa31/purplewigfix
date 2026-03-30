"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";

type Language = "en" | "fr";

interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    book: string;
  };
  hero: {
    headline: string;
    subtext: string;
    cta: string;
  };
  footer: {
    copyright: string;
  };
  [key: string]: Record<string, string> | string;
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      contact: "Contact",
      book: "Book Now",
    },
    hero: {
      headline: "Where Beauty Meets Tranquility",
      subtext: "Full-service salon experience for hair, skin, nails, lashes and wellness",
      cta: "Book Your Experience",
    },
    footer: {
      copyright: "All rights reserved",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "A propos",
      services: "Services",
      contact: "Contact",
      book: "Reserver",
    },
    hero: {
      headline: "Ou Beaute Rencontre Tranquillite",
      subtext: "Experience salon complete pour cheveux, peau, ongles, cils et bien-etre",
      cta: "Reservez Votre Experience",
    },
    footer: {
      copyright: "Tous droits reserves",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, subKey?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = localStorage.getItem("purplewigfix-lang") as Language | null;
    if (stored && (stored === "en" || stored === "fr")) {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("purplewigfix-lang", lang);
  }, []);

  const t = useCallback(
    (key: string, subKey?: string): string => {
      const data = translations[language][key];
      if (typeof data === "string") return data;
      if (data && subKey && typeof data === "object") {
        return (data as Record<string, string>)[subKey] ?? key;
      }
      return key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export default LanguageProvider;
