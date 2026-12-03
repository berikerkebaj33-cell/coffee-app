
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Props = {
  onBack: () => void;
};

type Page = 'main' | 'language' | 'currency' | 'privacy';

const languages = ['English', 'Русский', 'Қазақша'] as const;
const currencies = [
  { code: 'KZT', label: 'Kazakhstani Tenge ₸' },
  { code: 'USD', label: 'US Dollar $' },
  { code: 'EUR', label: 'Euro €' },
] as const;

const translations = {
  English: [
    'Settings', 'Customize your experience', 'Preferences',
    'Push Notifications', 'Order and app updates',
    'Special Offers', 'Receive discounts and promotions',
    'Dark Appearance', 'Use dark app theme', 'General',
    'Language', 'Currency', 'Privacy & Security',
    'Choose your preferred language',
    'Choose your preferred currency',
    'Selected'
  ],
  Русский: [
    'Настройки', 'Настройте приложение', 'Предпочтения',
    'Уведомления', 'Заказы и обновления',
    'Специальные предложения', 'Скидки и акции',
    'Тёмная тема', 'Использовать тёмную тему', 'Общие',
    'Язык', 'Валюта', 'Конфиденциальность и безопасность',
    'Выберите язык', 'Выберите валюту', 'Выбрано'
  ],
  Қазақша: [
    'Баптаулар', 'Қосымшаны баптаңыз', 'Қалаулар',
    'Хабарландырулар', 'Тапсырыстар мен жаңартулар',
    'Арнайы ұсыныстар', 'Жеңілдіктер мен акциялар',
    'Қараңғы режим', 'Қараңғы тақырыпты қолдану', 'Жалпы',
    'Тіл', 'Валюта', 'Құпиялылық және қауіпсіздік',
    'Қалаған тіліңізді таңдаңыз',
    'Қалаған валютаңызды таңдаңыз', 'Таңдалды'
  ],
};

export default function Settings({ onBack }: Props) {
  const {
    language,
    currency,
    setLanguage,
    setCurrency,
    isLoaded,
  } = useAppSettings();

  const [notifications, setNotifications] = useState(true);
  const [offers, setOffers] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [page, setPage] = useState<Page>('main');

  const t = translations[language];

  const renderHeader = (title: string, subtitle?: string) => (
    <>
      <TouchableOpacity
        onPress={() => page === 'main' ? onBack() : setPage('main')}
        style={styles.back}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </>
  );

  if (!isLoaded) {
    return (
      <View style={styles.container}>
        <Text style={styles.name}>Loading settings...</Text>
      </View>
    );
  }

  if (page === 'language') {
    return (
      <ScrollView style={styles.container}>
        {renderHeader(t[10], t[13])}

        {languages.map(item => (
          <TouchableOpacity
            key={item}
            style={styles.option}
            onPress={async () => {
              await setLanguage(item);
              setPage('main');
            }}
          >
            <Text style={styles.name}>{item}</Text>
            <Text style={styles.right}>
              {language === item ? `✓ ${t[15]}` : '›'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  if (page === 'currency') {
    return (
      <ScrollView style={styles.container}>
        {renderHeader(t[11], t[14])}

        {currencies.map(item => (
          <TouchableOpacity
            key={item.code}
            style={styles.option}
            onPress={async () => {
              await setCurrency(item.code);
              setPage('main');
            }}
          >
            <View>
              <Text style={styles.name}>{item.code}</Text>
              <Text style={styles.description}>{item.label}</Text>
            </View>
            <Text style={styles.right}>
              {currency === item.code ? `✓ ${t[15]}` : '›'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  if (page === 'privacy') {
    return (
      <ScrollView style={styles.container}>
        {renderHeader(t[12], 'Manage your privacy')}

        <View style={styles.privacyCard}>
          <Text style={styles.privacyIcon}>🔒</Text>
          <Text style={styles.name}>Privacy Policy</Text>
          <Text style={styles.description}>
            Learn how Coffee House handles and protects your personal information.
          </Text>
        </View>

        <View style={styles.privacyCard}>
          <Text style={styles.privacyIcon}>📄</Text>
          <Text style={styles.name}>Terms of Service</Text>
          <Text style={styles.description}>
            Read the terms and conditions for using our application.
          </Text>
        </View>

        <View style={styles.privacyCard}>
          <Text style={styles.privacyIcon}>🔑</Text>
          <Text style={styles.name}>Password Security</Text>
          <Text style={styles.description}>
            Keep your account password private and use a strong password.
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {renderHeader(t[0], t[1])}

      <Text style={styles.section}>{t[2]}</Text>

      <View style={styles.card}>
        <View style={styles.setting}>
          <Text style={styles.icon}>🔔</Text>
          <View style={styles.info}>
            <Text style={styles.name}>{t[3]}</Text>
            <Text style={styles.description}>{t[4]}</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#65564B', true: '#C58B52' }}
            thumbColor="#FFF5E9"
          />
        </View>

        <View style={styles.separator} />

        <View style={styles.setting}>
          <Text style={styles.icon}>🎁</Text>
          <View style={styles.info}>
            <Text style={styles.name}>{t[5]}</Text>
            <Text style={styles.description}>{t[6]}</Text>
          </View>
          <Switch
            value={offers}
            onValueChange={setOffers}
            trackColor={{ false: '#65564B', true: '#C58B52' }}
            thumbColor="#FFF5E9"
          />
        </View>

        <View style={styles.separator} />

        <View style={styles.setting}>
          <Text style={styles.icon}>🌙</Text>
          <View style={styles.info}>
            <Text style={styles.name}>{t[7]}</Text>
            <Text style={styles.description}>{t[8]}</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#65564B', true: '#C58B52' }}
            thumbColor="#FFF5E9"
          />
        </View>
      </View>

      <Text style={styles.section}>{t[9]}</Text>

      <TouchableOpacity
        style={styles.link}
        onPress={() => setPage('language')}
      >
        <Text style={styles.icon}>🌐</Text>
        <Text style={styles.name}>{t[10]}</Text>
        <Text style={styles.right}>{language} ›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.link}
        onPress={() => setPage('currency')}
      >
        <Text style={styles.icon}>💱</Text>
        <Text style={styles.name}>{t[11]}</Text>
        <Text style={styles.right}>{currency} ›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.link}
        onPress={() => setPage('privacy')}
      >
        <Text style={styles.icon}>🔒</Text>
        <Text style={styles.name}>{t[12]}</Text>
        <Text style={styles.right}>›</Text>
      </TouchableOpacity>

      <Text style={styles.version}>COFFEE APP • VERSION 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171311',
    padding: 22,
  },
  back: {
    marginTop: 25,
    marginBottom: 25,
  },
  backText: {
    color: '#D6A66A',
    fontSize: 16,
  },
  title: {
    color: '#FFF5E9',
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#9B8C80',
    marginTop: 7,
  },
  section: {
    color: '#FFF5E9',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#29211C',
    borderRadius: 18,
    paddingHorizontal: 15,
  },
  setting: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
  },
  icon: {
    fontSize: 22,
    marginRight: 13,
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#FFF5E9',
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    color: '#9B8C80',
    fontSize: 11,
    marginTop: 5,
  },
  separator: {
    height: 1,
    backgroundColor: '#45382F',
  },
  link: {
    backgroundColor: '#29211C',
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    color: '#C58B52',
    marginLeft: 'auto',
    fontSize: 12,
  },
  option: {
    backgroundColor: '#29211C',
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  privacyCard: {
    backgroundColor: '#29211C',
    padding: 20,
    borderRadius: 15,
    marginTop: 14,
  },
  privacyIcon: {
    fontSize: 26,
    marginBottom: 12,
  },
  version: {
    color: '#77685E',
    textAlign: 'center',
    fontSize: 10,
    marginVertical: 30,
    letterSpacing: 2,
  },
});
