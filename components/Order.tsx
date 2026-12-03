
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type OrderProps = {
  onBack?: () => void;
  onCheckout?: () => void;
};

const translations = {
  English: {
    back: '← Back',
    title: 'My Order',
    subtitle: 'Your coffee is waiting!',
    type: 'Medium • Hot Coffee',
    summary: 'Payment Summary',
    subtotal: 'Subtotal',
    delivery: 'Delivery Fee',
    total: 'Total',
    checkout: 'Place Order',
  },
  Русский: {
    back: '← Назад',
    title: 'Мой заказ',
    subtitle: 'Ваш кофе уже ждёт!',
    type: 'Средний • Горячий кофе',
    summary: 'Итог оплаты',
    subtotal: 'Промежуточный итог',
    delivery: 'Доставка',
    total: 'Итого',
    checkout: 'Оформить заказ',
  },
  Қазақша: {
    back: '← Артқа',
    title: 'Менің тапсырысым',
    subtitle: 'Сіздің кофеңіз дайын!',
    type: 'Орташа • Ыстық кофе',
    summary: 'Төлем қорытындысы',
    subtotal: 'Аралық сома',
    delivery: 'Жеткізу ақысы',
    total: 'Жалпы сома',
    checkout: 'Тапсырыс беру',
  },
};

export default function Order({
  onBack = () => {},
  onCheckout = () => {},
}: OrderProps) {
  const [quantity, setQuantity] = useState(1);
  const [rates, setRates] = useState({ USD: 0, EUR: 0 });

  const { language, currency } = useAppSettings();
  const t = translations[language];

  // Cappuccino: 1500 ₸, delivery: 500 ₸
  const price = 1500;
  const delivery = 500;
  const subtotal = price * quantity;
  const total = subtotal + delivery;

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
        console.log('Currency loading error:', error);
      }
    };

    getRates();
  }, []);

  const formatPrice = (amount: number) => {
    if (currency === 'KZT') {
      return `${amount.toLocaleString('en-US')} ₸`;
    }

    const rate = currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `${amount.toLocaleString('en-US')} ₸`;
    }

    return `${(amount * rate).toFixed(2)} ${currency}`;
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>{t.back}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{t.title}</Text>
      <Text style={styles.subtitle}>{t.subtitle}</Text>

      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
          }}
          style={styles.image}
        />

        <View style={styles.info}>
          <Text style={styles.name}>Cappuccino</Text>
          <Text style={styles.type}>{t.type}</Text>
          <Text style={styles.price}>{formatPrice(price)}</Text>

          <View style={styles.quantity}>
            <TouchableOpacity
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Text style={styles.button}>−</Text>
            </TouchableOpacity>

            <Text style={styles.number}>{quantity}</Text>

            <TouchableOpacity
              onPress={() => setQuantity(quantity + 1)}
            >
              <Text style={styles.button}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Text style={styles.heading}>{t.summary}</Text>

      <View style={styles.summary}>
        <Text style={styles.label}>{t.subtotal}</Text>
        <Text style={styles.value}>{formatPrice(subtotal)}</Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.label}>{t.delivery}</Text>
        <Text style={styles.value}>{formatPrice(delivery)}</Text>
      </View>

      <View style={styles.line} />

      <View style={styles.summary}>
        <Text style={styles.totalLabel}>{t.total}</Text>
        <Text style={styles.totalValue}>{formatPrice(total)}</Text>
      </View>

      <TouchableOpacity
        style={styles.checkout}
        onPress={onCheckout}
      >
        <Text style={styles.checkoutText}>{t.checkout}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
    padding: 20,
  },
  back: {
    color: '#75452B',
    fontSize: 18,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  subtitle: {
    color: '#8D7770',
    marginTop: 5,
    marginBottom: 25,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    elevation: 3,
  },
  image: {
    width: 115,
    height: 135,
    borderRadius: 14,
  },
  info: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  type: {
    color: '#8D7770',
    marginTop: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#A65E32',
    marginTop: 8,
  },
  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginTop: 8,
  },
  button: {
    fontSize: 23,
    color: '#75452B',
  },
  number: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#3E2723',
    marginTop: 30,
    marginBottom: 20,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 17,
  },
  label: {
    color: '#8D777D',
    fontSize: 16,
  },
  value: {
    color: '#3E2723',
    fontSize: 16,
    fontWeight: '600',
  },
  line: {
    height: 1,
    backgroundColor: '#E5D6C9',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#A65E32',
  },
  checkout: {
    backgroundColor: '#75452B',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
