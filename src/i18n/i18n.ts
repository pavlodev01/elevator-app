import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: { translation: { floor: "Floor" } },
  uk: { translation: { floor: "Поверх" } },
  de: { translation: { floor: "Stockwerk" } },
  fr: { translation: { floor: "Étage" } },
  es: { translation: { floor: "Piso" } },
  it: { translation: { floor: "Piano" } },
  pl: { translation: { floor: "Piętro" } },
  zh: { translation: { floor: "楼层" } },
  ja: { translation: { floor: "階" } },
  ar: { translation: { floor: "طابق" } },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
