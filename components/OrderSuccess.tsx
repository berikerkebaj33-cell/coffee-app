
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type OrderSuccessProps = {
  onHome: () => void;
  onTrackAgain: () => void;
};

export default function OrderSuccess({
  onHome,
  onTrackAgain,
}: OrderSuccessProps) {
  const { language, currency } = useAppSettings();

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
      title: 'Order Delivered!',
      subtitle: 'Your coffee has arrived safely. Enjoy every sip!',
      summary: 'Order Summary',
      number: 'Order Number',
      items: 'Items',
      payment: 'Payment',
      total: 'Total Paid',
      thanks: 'Thank you for choosing Coffee House ☕',
      tracking: 'View Order Tracking',
      home: 'Back to Home',
      coffee: '2 Coffee',
    },
    Русский: {
      title: 'Заказ доставлен!',
      subtitle: 'Ваш кофе успешно доставлен. Наслаждайтесь!',
      summary: 'Информация о заказе',
      number: 'Номер заказа',
      items: 'Товары',
      payment: 'Оплата',
      total: 'Оплачено',
      thanks: 'Спасибо, что выбрали Coffee House ☕',
      tracking: 'Отследить заказ',
      home: 'На главную',
      coffee: '2 кофе',
    },
    Қазақша: {
      title: 'Тапсырыс жеткізілді!',
      subtitle: 'Кофеңіз сәтті жеткізілді. Дәмін татыңыз!',
      summary: 'Тапсырыс туралы ақпарат',
      number: 'Тапсырыс нөмірі',
      items: 'Тауарлар',
      payment: 'Төлем',
      total: 'Төленген сома',
      thanks: 'Coffee House таңдағаныңызға рақмет ☕',
      tracking: 'Тапсырысты бақылау',
      home: 'Басты бетке қайту',
      coffee: '2 кофе',
    },
  };

  const t = translations[language];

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
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successCircle}>
          <Text style={styles.check}>✓</Text>
        </View>

        <Text style={styles.title}>{t.title}</Text>

        <Text style={styles.subtitle}>{t.subtitle}</Text>

        <View style={styles.orderCard}>
          <Text style={styles.cardTitle}>{t.summary}</Text>

          <View style={styles.row}>
            <Text style={styles.label}>{t.number}</Text>
            <Text style={styles.value}>#CF2026</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>{t.items}</Text>
            <Text style={styles.value}>{t.coffee}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>{t.payment}</Text>
            <Text style={styles.value}>Kaspi QR</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.row}>
            <Text style={styles.totalLabel}>{t.total}</Text>
            <Text style={styles.total}>
              {formatPrice(3000)}
            </Text>
          </View>
        </View>

        <Text style={styles.thanks}>{t.thanks}</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.trackButton}
          onPress={onTrackAgain}
        >
          <Text style={styles.trackText}>{t.tracking}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={onHome}
        >
          <Text style={styles.homeText}>{t.home}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
    justifyContent: 'space-between',
    padding: 22,
    paddingTop: 70,
    paddingBottom: 35,
  },
  content: {
    alignItems: 'center',
  },
  successCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#E3F3E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  check: {
    fontSize: 65,
    color: '#27AE60',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3E2723',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 12,
    marginBottom: 30,
  },
  orderCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    color: '#888',
    fontSize: 14,
  },
  value: {
    color: '#3E2723',
    fontSize: 14,
    fontWeight: '600',
  },
  line: {
    height: 1,
    backgroundColor: '#EEE',
    marginBottom: 17,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  thanks: {
    color: '#6F4E37',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 25,
  },
  buttons: {
    gap: 12,
  },
  trackButton: {
    backgroundColor: '#6F4E37',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
  },
  trackText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  homeButton: {
    backgroundColor: '#E8DFD3',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
  },
  homeText: {
    color: '#3E2723',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
