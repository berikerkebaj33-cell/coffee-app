
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

export type CustomizedCartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  details: string[];
};

type Props = {
  onBack: () => void;
  onAddToCart: (item: CustomizedCartItem) => void;
};

type Size = 'Small' | 'Medium' | 'Large';
type Milk = 'Regular' | 'Oat' | 'Almond';
type Syrup = 'None' | 'Vanilla' | 'Caramel' | 'Chocolate';
type Sugar = '0%' | '50%' | '100%';

const translations = {
  English: {
    back: 'Back',
    title: 'Customize Coffee',
    subtitle: 'Create your perfect Cappuccino',
    size: 'Choose Size',
    milk: 'Choose Milk',
    syrup: 'Choose Syrup',
    sugar: 'Sugar Level',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    regular: 'Regular',
    oat: 'Oat Milk',
    almond: 'Almond Milk',
    none: 'None',
    vanilla: 'Vanilla',
    caramel: 'Caramel',
    chocolate: 'Chocolate',
    noSugar: 'No Sugar',
    halfSugar: 'Half Sugar',
    fullSugar: 'Normal',
    total: 'Total Price',
    add: 'Add to Cart',
    added: 'Added to cart!',
    free: 'Free',
  },

  Русский: {
    back: 'Назад',
    title: 'Настройка кофе',
    subtitle: 'Создайте свой идеальный капучино',
    size: 'Выберите размер',
    milk: 'Выберите молоко',
    syrup: 'Выберите сироп',
    sugar: 'Количество сахара',
    small: 'Маленький',
    medium: 'Средний',
    large: 'Большой',
    regular: 'Обычное',
    oat: 'Овсяное молоко',
    almond: 'Миндальное молоко',
    none: 'Без сиропа',
    vanilla: 'Ваниль',
    caramel: 'Карамель',
    chocolate: 'Шоколад',
    noSugar: 'Без сахара',
    halfSugar: 'Половина сахара',
    fullSugar: 'Обычный',
    total: 'Итоговая цена',
    add: 'Добавить в корзину',
    added: 'Добавлено в корзину!',
    free: 'Бесплатно',
  },

  Қазақша: {
    back: 'Артқа',
    title: 'Кофені баптау',
    subtitle: 'Өзіңіздің капучиноңызды жасаңыз',
    size: 'Көлемін таңдаңыз',
    milk: 'Сүт түрін таңдаңыз',
    syrup: 'Сироп таңдаңыз',
    sugar: 'Қант мөлшері',
    small: 'Кіші',
    medium: 'Орташа',
    large: 'Үлкен',
    regular: 'Кәдімгі',
    oat: 'Сұлы сүті',
    almond: 'Бадам сүті',
    none: 'Сиропсыз',
    vanilla: 'Ваниль',
    caramel: 'Карамель',
    chocolate: 'Шоколад',
    noSugar: 'Қантсыз',
    halfSugar: 'Жартылай',
    fullSugar: 'Қалыпты',
    total: 'Жалпы баға',
    add: 'Себетке қосу',
    added: 'Себетке қосылды!',
    free: 'Тегін',
  },
};

const sizePrices: Record<Size, number> = {
  Small: 0,
  Medium: 300,
  Large: 500,
};

const milkPrices: Record<Milk, number> = {
  Regular: 0,
  Oat: 200,
  Almond: 200,
};

const syrupPrices: Record<Syrup, number> = {
  None: 0,
  Vanilla: 150,
  Caramel: 150,
  Chocolate: 150,
};

export default function CustomizeCoffee({
  onBack,
  onAddToCart,
}: Props) {
  const { language, currency } = useAppSettings();

  const t = translations[language];

  const [size, setSize] = useState<Size>('Medium');
  const [milk, setMilk] = useState<Milk>('Regular');
  const [syrup, setSyrup] = useState<Syrup>('None');
  const [sugar, setSugar] = useState<Sugar>('50%');

  const [rates, setRates] = useState<{
    USD?: number;
    EUR?: number;
  }>({});

  // Load currency exchange rates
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
        console.log('Currency rates loading error:', error);
      }
    };

    loadRates();

    return () => {
      active = false;
    };
  }, []);

  // Calculate product price in KZT
  const totalPrice =
    1500 +
    sizePrices[size] +
    milkPrices[milk] +
    syrupPrices[syrup];

  // Format price according to selected currency
  const formatPrice = (price: number) => {
    if (currency === 'KZT') {
      return `${price.toLocaleString('en-US')} ₸`;
    }

    const rate = currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `${price.toLocaleString('en-US')} ₸`;
    }

    const converted = price * rate;
    const symbol = currency === 'USD' ? '$' : '€';

    return `${symbol}${converted.toFixed(2)}`;
  };

  const formatExtra = (price: number) => {
    return price === 0
      ? t.free
      : `+${formatPrice(price)}`;
  };

  // Add customized coffee to cart
  const handleAddToCart = () => {
    const item: CustomizedCartItem = {
      id: `custom-${Date.now()}`,
      name: 'Cappuccino',
      price: totalPrice,
      quantity: 1,
      details: [
        size,
        milk,
        syrup,
        sugar,
      ],
    };

    onAddToCart(item);

    Alert.alert('Coffee House ☕', t.added);
  };

  // Reusable option button
  const renderOption = (
    label: string,
    selected: boolean,
    onPress: () => void,
    extra?: string
  ) => (
    <TouchableOpacity
      key={label}
      style={[
        styles.option,
        selected && styles.selectedOption,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.optionText,
          selected && styles.selectedOptionText,
        ]}
      >
        {label}
      </Text>

      {extra ? (
        <Text
          style={[
            styles.extraText,
            selected && styles.selectedOptionText,
          ]}
        >
          {extra}
        </Text>
      ) : null}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
      >
        <Text style={styles.backText}>
          ← {t.back}
        </Text>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Coffee Image */}
        <View style={styles.imageContainer}>
          <Text style={styles.coffeeImage}>☕</Text>
        </View>

        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>

        {/* Size */}
        <Text style={styles.sectionTitle}>{t.size}</Text>

        <View style={styles.optionsRow}>
          {renderOption(
            t.small,
            size === 'Small',
            () => setSize('Small'),
            formatExtra(sizePrices.Small)
          )}

          {renderOption(
            t.medium,
            size === 'Medium',
            () => setSize('Medium'),
            formatExtra(sizePrices.Medium)
          )}

          {renderOption(
            t.large,
            size === 'Large',
            () => setSize('Large'),
            formatExtra(sizePrices.Large)
          )}
        </View>

        {/* Milk */}
        <Text style={styles.sectionTitle}>{t.milk}</Text>

        <View style={styles.optionsRow}>
          {renderOption(
            t.regular,
            milk === 'Regular',
            () => setMilk('Regular'),
            formatExtra(milkPrices.Regular)
          )}

          {renderOption(
            t.oat,
            milk === 'Oat',
            () => setMilk('Oat'),
            formatExtra(milkPrices.Oat)
          )}

          {renderOption(
            t.almond,
            milk === 'Almond',
            () => setMilk('Almond'),
            formatExtra(milkPrices.Almond)
          )}
        </View>

        {/* Syrup */}
        <Text style={styles.sectionTitle}>{t.syrup}</Text>

        <View style={styles.optionsRow}>
          {renderOption(
            t.none,
            syrup === 'None',
            () => setSyrup('None'),
            formatExtra(syrupPrices.None)
          )}

          {renderOption(
            t.vanilla,
            syrup === 'Vanilla',
            () => setSyrup('Vanilla'),
            formatExtra(syrupPrices.Vanilla)
          )}

          {renderOption(
            t.caramel,
            syrup === 'Caramel',
            () => setSyrup('Caramel'),
            formatExtra(syrupPrices.Caramel)
          )}

          {renderOption(
            t.chocolate,
            syrup === 'Chocolate',
            () => setSyrup('Chocolate'),
            formatExtra(syrupPrices.Chocolate)
          )}
        </View>

        {/* Sugar */}
        <Text style={styles.sectionTitle}>{t.sugar}</Text>

        <View style={styles.optionsRow}>
          {renderOption(
            t.noSugar,
            sugar === '0%',
            () => setSugar('0%')
          )}

          {renderOption(
            t.halfSugar,
            sugar === '50%',
            () => setSugar('50%')
          )}

          {renderOption(
            t.fullSugar,
            sugar === '100%',
            () => setSugar('100%')
          )}
        </View>

        {/* Total Price */}
        <View style={styles.priceContainer}>
          <Text style={styles.totalLabel}>
            {t.total}
          </Text>

          <Text style={styles.totalPrice}>
            {formatPrice(totalPrice)}
          </Text>
        </View>

        {/* Add to Cart */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddToCart}
        >
          <Text style={styles.addButtonText}>
            {t.add}
          </Text>
        </TouchableOpacity>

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

  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 35,
  },

  imageContainer: {
    height: 145,
    backgroundColor: '#F0E3D5',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  coffeeImage: {
    fontSize: 85,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#352317',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 6,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#352317',
    marginTop: 25,
    marginBottom: 12,
  },

  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  option: {
    backgroundColor: '#F0E3D5',
    borderWidth: 1,
    borderColor: '#F0E3D5',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 13,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 85,
  },

  selectedOption: {
    backgroundColor: '#593820',
    borderColor: '#593820',
  },

  optionText: {
    color: '#593820',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },

  selectedOptionText: {
    color: '#FFFFFF',
  },

  extraText: {
    fontSize: 11,
    color: '#8D7770',
    marginTop: 4,
  },

  priceContainer: {
    marginTop: 30,
    padding: 18,
    backgroundColor: '#F0E3D5',
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#593820',
  },

  totalPrice: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#593820',
  },

  addButton: {
    backgroundColor: '#CF2026',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 18,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
