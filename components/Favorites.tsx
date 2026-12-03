
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Props = {
  onBack: () => void;
};

const initialFavorites = [
  { id: 1, name: 'Cappuccino', price: 1500, icon: '☕' },
  { id: 2, name: 'Iced Latte', price: 1800, icon: '🥤' },
  { id: 3, name: 'Mocha', price: 1700, icon: '🍫' },
];

export default function Favorites({ onBack }: Props) {
  const { language, currency } = useAppSettings();

  const [favorites, setFavorites] = useState(initialFavorites);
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
      title: 'My Favorites ❤️',
      sub: 'Your favorite drinks in one place',
      empty: 'No favorites yet.',
    },
    Русский: {
      back: '← Назад на главную',
      title: 'Избранное ❤️',
      sub: 'Ваши любимые напитки в одном месте',
      empty: 'Пока нет избранных товаров.',
    },
    Қазақша: {
      back: '← Басты бетке қайту',
      title: 'Таңдаулыларым ❤️',
      sub: 'Сүйікті сусындарыңыз бір жерде',
      empty: 'Әзірге таңдаулы тауарлар жоқ.',
    },
  };

  const t = translations[language];

  const removeFavorite = (id: number) => {
    setFavorites(current =>
      current.filter(item => item.id !== id)
    );
  };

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

      {favorites.length > 0 ? (
        favorites.map(item => (
          <View key={item.id} style={s.item}>
            <Text style={s.icon}>{item.icon}</Text>

            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.price}>
                {formatPrice(item.price)}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => removeFavorite(item.id)}
            >
              <Text style={s.remove}>♥</Text>
            </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#352317',
  },
  sub: {
    color: '#999',
    marginTop: 8,
    marginBottom: 25,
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#352317',
  },
  price: {
    color: '#8B5E3C',
    marginTop: 5,
  },
  remove: {
    color: '#B64A4A',
    fontSize: 25,
  },
  empty: {
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
});
