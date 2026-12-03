
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type PaymentProps = {
  onBack: () => void;
  onContinue: (method: string) => void;
};

const paymentMethods = [
  { id: 'kaspi', name: 'Kaspi QR', icon: '🔴' },
  { id: 'card', name: 'Bank Card', icon: '💳' },
  { id: 'cash', name: 'Cash', icon: '💵' },
];

export default function Payment({
  onBack,
  onContinue,
}: PaymentProps) {
  const { language, currency } = useAppSettings();

  const [selected, setSelected] = useState('kaspi');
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
      back: '← Back',
      title: 'Payment Method',
      subtitle: 'Choose how you want to pay',
      summary: 'Order Summary',
      coffee: 'Coffee Order',
      delivery: 'Delivery Fee',
      total: 'Total',
      select: 'Select Payment Option',
      descriptions: [
        'Pay with Kaspi',
        'Visa / Mastercard',
        'Pay when delivered',
      ],
      names: ['Kaspi QR', 'Bank Card', 'Cash'],
      confirm: 'Confirm Payment →',
      note: '🔒 Your payment information is secure',
    },
    Русский: {
      back: '← Назад',
      title: 'Способ оплаты',
      subtitle: 'Выберите удобный способ оплаты',
      summary: 'Итог заказа',
      coffee: 'Заказ кофе',
      delivery: 'Доставка',
      total: 'Итого',
      select: 'Выберите способ оплаты',
      descriptions: [
        'Оплата через Kaspi',
        'Visa / Mastercard',
        'Оплата при доставке',
      ],
      names: ['Kaspi QR', 'Банковская карта', 'Наличные'],
      confirm: 'Подтвердить оплату →',
      note: '🔒 Ваши платёжные данные защищены',
    },
    Қазақша: {
      back: '← Артқа',
      title: 'Төлем әдісі',
      subtitle: 'Төлем жасаудың ыңғайлы әдісін таңдаңыз',
      summary: 'Тапсырыс қорытындысы',
      coffee: 'Кофе тапсырысы',
      delivery: 'Жеткізу ақысы',
      total: 'Жалпы сома',
      select: 'Төлем әдісін таңдаңыз',
      descriptions: [
        'Kaspi арқылы төлеу',
        'Visa / Mastercard',
        'Жеткізілген кезде төлеу',
      ],
      names: ['Kaspi QR', 'Банк картасы', 'Қолма-қол ақша'],
      confirm: 'Төлемді растау →',
      note: '🔒 Төлем ақпаратыңыз қауіпсіз',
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

  const coffeePrice = 2500;
  const deliveryPrice = 500;
  const totalPrice = coffeePrice + deliveryPrice;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>{t.back}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>{t.summary}</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>{t.coffee}</Text>
            <Text style={styles.summaryText}>
              {formatPrice(coffeePrice)}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>{t.delivery}</Text>
            <Text style={styles.summaryText}>
              {formatPrice(deliveryPrice)}
            </Text>
          </View>

          <View style={styles.line} />

          <View style={styles.summaryRow}>
            <Text style={styles.total}>{t.total}</Text>
            <Text style={styles.total}>
              {formatPrice(totalPrice)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t.select}</Text>

        {paymentMethods.map((method, index) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.method,
              selected === method.id && styles.selectedMethod,
            ]}
            onPress={() => setSelected(method.id)}
          >
            <Text style={styles.icon}>{method.icon}</Text>

            <View style={styles.methodInfo}>
              <Text style={styles.methodName}>
                {t.names[index]}
              </Text>
              <Text style={styles.description}>
                {t.descriptions[index]}
              </Text>
            </View>

            <View
              style={[
                styles.radio,
                selected === method.id && styles.radioSelected,
              ]}
            >
              {selected === method.id && (
                <View style={styles.radioDot} />
              )}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.button}
          onPress={() => onContinue(selected)}
        >
          <Text style={styles.buttonText}>{t.confirm}</Text>
        </TouchableOpacity>

        <Text style={styles.note}>{t.note}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
  },
  content: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },
  back: {
    fontSize: 17,
    color: '#6F4E37',
    marginBottom: 25,
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginTop: 8,
    marginBottom: 25,
  },
  summary: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  summaryText: {
    fontSize: 15,
    color: '#777',
  },
  line: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 10,
  },
  total: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#3E2723',
    marginTop: 28,
    marginBottom: 15,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#EEE',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  selectedMethod: {
    borderColor: '#6F4E37',
    backgroundColor: '#F3EBE3',
  },
  icon: {
    fontSize: 27,
    marginRight: 14,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  description: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#AAA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#6F4E37',
  },
  radioDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#6F4E37',
  },
  button: {
    backgroundColor: '#6F4E37',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  note: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 18,
  },
});
