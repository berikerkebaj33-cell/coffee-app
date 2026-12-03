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

type DetailItemProps = {
  onBack?: () => void;
  onAddToOrder?: () => void;
};

const translations = {
  English: {
    back: '← Back',
    subtitle: 'Coffee • Hot Drink',
    descriptionTitle: 'Description',
    description:
      'A delicious cappuccino made with rich espresso, steamed milk and a smooth layer of milk foam.',
    chooseSize: 'Choose Size',
    quantity: 'Quantity',
    add: 'Add to Order',
  },
  Русский: {
    back: '← Назад',
    subtitle: 'Кофе • Горячий напиток',
    descriptionTitle: 'Описание',
    description:
      'Вкусный капучино из насыщенного эспрессо, горячего молока и нежной молочной пенки.',
    chooseSize: 'Выберите размер',
    quantity: 'Количество',
    add: 'Добавить в заказ',
  },
  Қазақша: {
    back: '← Артқа',
    subtitle: 'Кофе • Ыстық сусын',
    descriptionTitle: 'Сипаттамасы',
    description:
      'Қою эспрессо, ыстық сүт және жұмсақ сүт көбігінен жасалған дәмді капучино.',
    chooseSize: 'Өлшемді таңдаңыз',
    quantity: 'Саны',
    add: 'Тапсырысқа қосу',
  },
};

export default function DetailItem({
  onBack = () => {},
  onAddToOrder = () => {},
}: DetailItemProps) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('M');
  const [rates, setRates] = useState({
    USD: 0,
    EUR: 0,
  });

  const { language, currency } = useAppSettings();
  const t = translations[language];

  const basePriceKZT = 1500;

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

  const formatPrice = (priceKZT: number) => {
    if (currency === 'KZT') {
      return `${priceKZT.toLocaleString('en-US')} ₸`;
    }

    const rate = currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `${priceKZT.toLocaleString('en-US')} ₸`;
    }

    return `${(priceKZT * rate).toFixed(2)} ${currency}`;
  };

  const totalPrice = basePriceKZT * quantity;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>{t.back}</Text>
      </TouchableOpacity>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
        }}
        style={styles.image}
      />

      <Text style={styles.title}>Cappuccino</Text>
      <Text style={styles.subtitle}>{t.subtitle}</Text>
      <Text style={styles.price}>{formatPrice(basePriceKZT)}</Text>

      <Text style={styles.heading}>{t.descriptionTitle}</Text>
      <Text style={styles.description}>{t.description}</Text>

      <Text style={styles.heading}>{t.chooseSize}</Text>

      <View style={styles.sizes}>
        {['S', 'M', 'L'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.sizeButton,
              size === item && styles.selectedSize,
            ]}
            onPress={() => setSize(item)}
          >
            <Text
              style={[
                styles.sizeText,
                size === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.heading}>{t.quantity}</Text>

      <View style={styles.quantity}>
        <TouchableOpacity
          onPress={() => setQuantity(Math.max(1, quantity - 1))}
        >
          <Text style={styles.quantityButton}>−</Text>
        </TouchableOpacity>

        <Text style={styles.quantityNumber}>{quantity}</Text>

        <TouchableOpacity
          onPress={() => setQuantity(quantity + 1)}
        >
          <Text style={styles.quantityButton}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddToOrder}
      >
        <Text style={styles.addText}>
          {t.add} • {formatPrice(totalPrice)}
        </Text>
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
    fontSize: 18,
    color: '#75452B',
    marginBottom: 20,
    fontWeight: '600',
  },
  image: {
    width: '100%',
    height: 230,
    borderRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3E2723',
    marginTop: 20,
  },
  subtitle: {
    color: '#8D7770',
    marginTop: 5,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#A65E32',
    marginTop: 15,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#3E2723',
    marginTop: 25,
    marginBottom: 10,
  },
  description: {
    color: '#76645B',
    fontSize: 15,
    lineHeight: 23,
  },
  sizes: {
    flexDirection: 'row',
    gap: 12,
  },
  sizeButton: {
    width: 55,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#F0E5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedSize: {
    backgroundColor: '#75452B',
  },
  sizeText: {
    fontSize: 16,
    color: '#75452B',
  },
  selectedText: {
    color: '#FFFFFF',
  },
  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  quantityButton: {
    fontSize: 28,
    color: '#75452B',
  },
  quantityNumber: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#75452B',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});