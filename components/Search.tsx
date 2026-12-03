
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Props = {
  onBack: () => void;
};

const products = [
  { name: 'Cappuccino', price: 1500, icon: '☕' },
  { name: 'Iced Latte', price: 1800, icon: '🥤' },
  { name: 'Espresso', price: 1200, icon: '☕' },
  { name: 'Caramel Macchiato', price: 2000, icon: '🧋' },
  { name: 'Mocha', price: 1700, icon: '🍫' },
];

export default function Search({ onBack }: Props) {
  const { language, currency } = useAppSettings();

  const [query, setQuery] = useState('');
  const [rates, setRates] = useState({
    USD: 0,
    EUR: 0,
  });

  useEffect(() => {
    const getRates = async () => {
      try {
        const response = await fetch(
          'https://open.er-api.com/v6/latest/KZT'
        );
        const data = await response.json();

        if (data.result === 'success') {
          setRates({
            USD: data.rates.USD,
            EUR: data.rates.EUR,
          });
        }
      } catch (error) {
        console.log('Currency API error:', error);
      }
    };

    getRates();
  }, []);

  const translations = {
    English: {
      back: '← Back to Home',
      title: 'Search',
      sub: 'Find your favorite coffee',
      placeholder: 'Search coffee...',
      heading: 'Search Results',
      empty: 'No products found.',
    },
    Русский: {
      back: '← Назад на главную',
      title: 'Поиск',
      sub: 'Найдите свой любимый кофе',
      placeholder: 'Поиск кофе...',
      heading: 'Результаты поиска',
      empty: 'Товары не найдены.',
    },
    Қазақша: {
      back: '← Басты бетке қайту',
      title: 'Іздеу',
      sub: 'Өзіңізге ұнайтын кофені табыңыз',
      placeholder: 'Кофе іздеу...',
      heading: 'Іздеу нәтижелері',
      empty: 'Тауар табылмады.',
    },
  };

  const t = translations[language];

  const filtered = products.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const formatPrice = (price: number) => {
    if (currency === 'KZT') {
      return `₸ ${price.toLocaleString('en-US')}`;
    }

    const rate = rates[currency];

    if (!rate) {
      return `₸ ${price.toLocaleString('en-US')}`;
    }

    const converted = price * rate;

    return currency === 'USD'
      ? `$ ${converted.toFixed(2)}`
      : `€ ${converted.toFixed(2)}`;
  };

  return (
    <ScrollView style={s.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={s.back}>{t.back}</Text>
      </TouchableOpacity>

      <Text style={s.title}>{t.title}</Text>
      <Text style={s.sub}>{t.sub}</Text>

      <TextInput
        style={s.input}
        placeholder={t.placeholder}
        placeholderTextColor="#999"
        value={query}
        onChangeText={setQuery}
      />

      <Text style={s.heading}>{t.heading}</Text>

      {filtered.length > 0 ? (
        filtered.map(item => (
          <View key={item.name} style={s.item}>
            <Text style={s.icon}>{item.icon}</Text>

            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.price}>
                {formatPrice(item.price)}
              </Text>
            </View>
          </View>
        ))
      ) : (
        <Text style={s.empty}>{t.empty}</Text>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
    padding: 22,
    paddingTop: 55,
  },
  back: {
    color: '#8B5E3C',
    marginBottom: 25,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352317',
  },
  sub: {
    color: '#999',
    marginTop: 7,
    marginBottom: 25,
  },
  input: {
    backgroundColor: '#F0E3D5',
    padding: 17,
    borderRadius: 13,
    color: '#352317',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#352317',
    marginVertical: 22,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 17,
    borderRadius: 15,
    marginBottom: 12,
  },
  icon: {
    fontSize: 35,
    marginRight: 15,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#352317',
  },
  price: {
    color: '#8B5E3C',
    marginTop: 5,
  },
  empty: {
    color: '#999',
    textAlign: 'center',
    marginTop: 30,
  },
});
