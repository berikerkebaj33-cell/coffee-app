
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

type Language = 'English' | 'Русский' | 'Қазақша';
type Currency = 'KZT' | 'USD' | 'EUR';

type SettingsContextType = {
  language: Language;
  currency: Currency;
  setLanguage: (value: Language) => Promise<void>;
  setCurrency: (value: Currency) => Promise<void>;
  isLoaded: boolean;
};

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined
);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('English');
  const [currency, setCurrencyState] = useState<Currency>('KZT');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('appLanguage');
        const savedCurrency = await AsyncStorage.getItem('appCurrency');

        if (
          savedLanguage === 'English' ||
          savedLanguage === 'Русский' ||
          savedLanguage === 'Қазақша'
        ) {
          setLanguageState(savedLanguage);
        }

        if (
          savedCurrency === 'KZT' ||
          savedCurrency === 'USD' ||
          savedCurrency === 'EUR'
        ) {
          setCurrencyState(savedCurrency);
        }
      } catch (error) {
        console.log('Settings loading error:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadSettings();
  }, []);

  const setLanguage = async (value: Language) => {
    setLanguageState(value);
    try {
      await AsyncStorage.setItem('appLanguage', value);
    } catch (error) {
      console.log('Language saving error:', error);
    }
  };

  const setCurrency = async (value: Currency) => {
    setCurrencyState(value);
    try {
      await AsyncStorage.setItem('appCurrency', value);
    } catch (error) {
      console.log('Currency saving error:', error);
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        language,
        currency,
        setLanguage,
        setCurrency,
        isLoaded,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useAppSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error(
      'useAppSettings must be used inside SettingsProvider'
    );
  }

  return context;
}
