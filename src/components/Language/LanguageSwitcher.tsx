import { useTranslation } from "react-i18next";
import { LanguageButtonWrapper, LanguageSelect } from "./styles";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = ["en", "uk", "de", "fr", "es", "it", "pl", "ru", "zh", "ja", "ar"];

  return (
    <LanguageButtonWrapper>
      <LanguageSelect
        value={i18n.language}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => i18n.changeLanguage(e.target.value)}
      >
        {languages.map((lng) => (
          <option key={lng} value={lng}>
            {lng.toUpperCase()}
          </option>
        ))}
      </LanguageSelect>
    </LanguageButtonWrapper>
  );
};
