import React, { createContext, useContext, useMemo, useState } from "react";

export type AppLanguage = "en" | "ar";

type SettingsContextValue = {
  language: AppLanguage;
  isDarkMode: boolean;
  setLanguage: (value: AppLanguage) => void;
  toggleDarkMode: () => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<AppLanguage>("en");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const value = useMemo(
    () => ({
      language,
      isDarkMode,
      setLanguage,
      toggleDarkMode,
    }),
    [language, isDarkMode],
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }

  return context;
};
