
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Props = {
  subtotalKzt: number;
  onBack: () => void;
  onApplyDiscount: (discountAmount: number, code: string) => void;
};

const translations = {
  English: {
    back: 'Back',
    title: 'Promo Codes',
    subtitle: 'Get discounts on your favorite coffee!',
    enterCode: 'Enter promo code',
    placeholder: 'Enter your code',
    apply: 'Apply Code',
    available: 'Available Promo Codes',
    firstDescription: 'Get 20% off orders over 2,000 ₸',
    secondDescription: 'Get 10% off your order',
    invalid: 'Invalid promo code. Please try again.',
    minimum: 'Minimum order amount is',
    success: 'Promo code applied successfully!',
    saved: 'You saved',
    empty: 'Please enter a promo code.',
    subtotal: 'Your subtotal',
  },

  Русский: {
    back: 'Назад',
    title: 'Промокоды',
    subtitle: 'Получайте скидки на любимый кофе!',
    enterCode: 'Введите промокод',
    placeholder: 'Введите ваш код',
    apply: 'Применить',
    available: 'Доступные промокоды',
    firstDescription: 'Скидка 20% при заказе от 2 000 ₸',
    secondDescription: 'Скидка 10% на ваш заказ',
    invalid: 'Неверный промокод. Попробуйте снова.',
    minimum: 'Минимальная сумма заказа:',
    success: 'Промокод успешно применён!',
    saved: 'Ваша экономия:',
    empty: 'Пожалуйста, введите промокод.',
    subtotal: 'Сумма заказа',
  },

  Қазақша: {
    back: 'Артқа',
    title: 'Промокодтар',
    subtitle: 'Сүйікті кофеңізге жеңілдік алыңыз!',
    enterCode: 'Промокод енгізіңіз',
    placeholder: 'Кодты енгізіңіз',
    apply: 'Қолдану',
    available: 'Қолжетімді промокодтар',
    firstDescription: '2 000 ₸-ден жоғары тапсырысқа 20% жеңілдік',
    secondDescription: 'Тапсырысыңызға 10% жеңілдік',
    invalid: 'Промокод қате. Қайта тексеріңіз.',
    minimum: 'Тапсырыстың ең аз сомасы:',
    success: 'Промокод сәтті қолданылды!',
    saved: 'Сіз үнемдедіңіз:',
    empty: 'Алдымен промокод енгізіңіз.',
    subtotal: 'Тапсырыс сомасы',
  },
};

const promoCodes = {
  COFFEE20: {
    discount: 20,
    minimum: 2000,
  },
  WELCOME10: {
    discount: 10,
    minimum: 0,
  },
};

export default function PromoCode({
  subtotalKzt,
  onBack,
  onApplyDiscount,
}: Props) {
  const { language, currency } = useAppSettings();

  const t = translations[language];

  const [code, setCode] = useState('');

  const [rates, setRates] = useState<{
    USD?: number;
    EUR?: number;
  }>({});

  useEffect(() => {
    let active = true;

    const loadRates = async () => {
      try {
        const response = await fetch(
          'https://open.er-api.com/v6/latest/KZT'
        );

        if (!response.ok) {
          throw new Error('Currency request failed');
        }

        const data = await response.json();

        if (active && data.result === 'success') {
          setRates({
            USD: data.rates?.USD,
            EUR: data.rates?.EUR,
          });
        }
      } catch (error) {
        console.log('Promo currency error:', error);
      }
    };

    loadRates();

    return () => {
      active = false;
    };
  }, []);

  const formatPrice = (price: number) => {
    if (currency === 'KZT') {
      return `${price.toLocaleString('en-US')} ₸`;
    }

    const rate = currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `${price.toLocaleString('en-US')} ₸`;
    }

    const symbol = currency === 'USD' ? '$' : '€';

    return `${symbol}${(price * rate).toFixed(2)}`;
  };

  const handleApply = () => {
    const enteredCode = code.trim().toUpperCase();

    if (!enteredCode) {
      Alert.alert('Coffee House ☕', t.empty);
      return;
    }

    const promo = promoCodes[
      enteredCode as keyof typeof promoCodes
    ];

    if (!promo) {
      Alert.alert('Coffee House ☕', t.invalid);
      return;
    }

    if (subtotalKzt < promo.minimum) {
      Alert.alert(
        'Coffee House ☕',
        `${t.minimum} ${formatPrice(promo.minimum)}`
      );
      return;
    }

    if (subtotalKzt <= 0) {
      Alert.alert('Coffee House ☕', t.empty);
      return;
    }

    const discountAmount = Math.round(
      subtotalKzt * promo.discount / 100
    );

    onApplyDiscount(discountAmount, enteredCode);

    Alert.alert(
      'Coffee House ☕',
      `${t.success}\n${t.saved} ${formatPrice(discountAmount)}`
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onBack}
        style={styles.backButton}
      >
        <Text style={styles.backText}>
          ← {t.back}
        </Text>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.hero}>
          <Text style={styles.heroIcon}>🎟️</Text>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>
            {t.subtotal}
          </Text>

          <Text style={styles.summaryPrice}>
            {formatPrice(subtotalKzt)}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          {t.enterCode}
        </Text>

        <TextInput
          style={styles.input}
          value={code}
          onChangeText={value => setCode(value.toUpperCase())}
          placeholder={t.placeholder}
          placeholderTextColor="#A8958C"
          autoCapitalize="characters"
          autoCorrect={false}
        />

        <TouchableOpacity
          style={styles.applyButton}
          onPress={handleApply}
        >
          <Text style={styles.applyButtonText}>
            {t.apply}
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>
          {t.available}
        </Text>

        <View style={styles.promoCard}>
          <View style={styles.promoIcon}>
            <Text style={styles.promoEmoji}>☕</Text>
          </View>

          <View style={styles.promoInfo}>
            <Text style={styles.promoCode}>
              COFFEE20
            </Text>

            <Text style={styles.promoDescription}>
              {t.firstDescription}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setCode('COFFEE20')}
            style={styles.selectButton}
          >
            <Text style={styles.selectText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.promoCard}>
          <View style={styles.promoIcon}>
            <Text style={styles.promoEmoji}>🎁</Text>
          </View>

          <View style={styles.promoInfo}>
            <Text style={styles.promoCode}>
              WELCOME10
            </Text>

            <Text style={styles.promoDescription}>
              {t.secondDescription}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setCode('WELCOME10')}
            style={styles.selectButton}
          >
            <Text style={styles.selectText}>+</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
    paddingTop: 50,
  },

  backButton: {
    paddingHorizontal: 22,
    paddingVertical: 10,
  },

  backText: {
    color: '#CF2026',
    fontSize: 17,
    fontWeight: '600',
  },

  content: {
    paddingHorizontal: 22,
    paddingBottom: 35,
  },

  hero: {
    alignItems: 'center',
    backgroundColor: '#F0E3D5',
    paddingVertical: 28,
    borderRadius: 20,
    marginTop: 12,
  },

  heroIcon: {
    fontSize: 55,
  },

  title: {
    color: '#352317',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 12,
  },

  subtitle: {
    color: '#8D7770',
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 10,
  },

  summary: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 14,
    marginTop: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },

  summaryLabel: {
    color: '#8D7770',
    fontSize: 14,
  },

  summaryPrice: {
    color: '#593820',
    fontWeight: 'bold',
    fontSize: 17,
  },

  sectionTitle: {
    color: '#352317',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3D4C8',
    borderRadius: 13,
    padding: 16,
    fontSize: 16,
    color: '#352317',
  },

  applyButton: {
    backgroundColor: '#CF2026',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 13,
  },

  applyButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  promoCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },

  promoIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#F0E3D5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  promoEmoji: {
    fontSize: 25,
  },

  promoInfo: {
    flex: 1,
    marginLeft: 12,
  },

  promoCode: {
    color: '#593820',
    fontSize: 16,
    fontWeight: 'bold',
  },

  promoDescription: {
    color: '#8D7770',
    fontSize: 11,
    marginTop: 5,
  },

  selectButton: {
    width: 34,
    height: 34,
    backgroundColor: '#F0E3D5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectText: {
    fontSize: 22,
    color: '#593820',
    fontWeight: 'bold',
  },
});
