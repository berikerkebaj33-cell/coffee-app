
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

type Props = {
  onBack: () => void;
  onAddToCart: (product: {
    name: string;
    price: number;
    icon: string;
  }) => void;
};

type Offer = {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  discount: number;
  icon: string;
};

const offers: Offer[] = [
  {
    id: 'offer-cappuccino',
    name: 'cappuccino',
    description: 'cappuccinoDesc',
    basePrice: 1500,
    discount: 20,
    icon: '☕',
  },
  {
    id: 'offer-latte',
    name: 'latte',
    description: 'latteDesc',
    basePrice: 1800,
    discount: 15,
    icon: '🥤',
  },
  {
    id: 'offer-combo',
    name: 'combo',
    description: 'comboDesc',
    basePrice: 3200,
    discount: 25,
    icon: '☕🍰',
  },
];

const translations = {
  English: {
    back: 'Back',
    title: 'Daily Offers',
    subtitle: 'Special deals made for coffee lovers!',
    available: 'Today’s Special Deals',
    discount: 'OFF',
    original: 'Original price',
    price: 'Offer price',
    add: 'Add to Cart',
    added: 'Added to cart!',
    empty: 'Enjoy our special offers today!',
    cappuccino: 'Cappuccino',
    cappuccinoDesc: 'Classic creamy cappuccino',
    latte: 'Iced Latte',
    latteDesc: 'Refreshing cold coffee',
    combo: 'Coffee & Cake Combo',
    comboDesc: 'One coffee and one delicious cake',
    savings: 'You save',
    badge: 'SPECIAL OFFER',
  },

  Русский: {
    back: 'Назад',
    title: 'Ежедневные акции',
    subtitle: 'Специальные предложения для любителей кофе!',
    available: 'Сегодняшние предложения',
    discount: 'СКИДКА',
    original: 'Старая цена',
    price: 'Цена по акции',
    add: 'В корзину',
    added: 'Добавлено в корзину!',
    empty: 'Воспользуйтесь нашими акциями!',
    cappuccino: 'Капучино',
    cappuccinoDesc: 'Классический сливочный капучино',
    latte: 'Айс-латте',
    latteDesc: 'Освежающий холодный кофе',
    combo: 'Кофе и торт',
    comboDesc: 'Один кофе и вкусный торт',
    savings: 'Экономия',
    badge: 'СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ',
  },

  Қазақша: {
    back: 'Артқа',
    title: 'Күнделікті ұсыныстар',
    subtitle: 'Кофе сүйетіндерге арналған арнайы жеңілдіктер!',
    available: 'Бүгінгі арнайы ұсыныстар',
    discount: 'ЖЕҢІЛДІК',
    original: 'Бастапқы баға',
    price: 'Жеңілдік бағасы',
    add: 'Себетке қосу',
    added: 'Себетке қосылды!',
    empty: 'Бүгінгі арнайы ұсыныстарды пайдаланыңыз!',
    cappuccino: 'Капучино',
    cappuccinoDesc: 'Классикалық кілегейлі капучино',
    latte: 'Мұзды латте',
    latteDesc: 'Салқын сергітетін кофе',
    combo: 'Кофе және торт',
    comboDesc: 'Бір кофе және дәмді торт',
    savings: 'Үнемдейсіз',
    badge: 'АРНАЙЫ ҰСЫНЫС',
  },
};

export default function DailyOffers({
  onBack,
  onAddToCart,
}: Props) {
  const { language, currency } = useAppSettings();
  const t = translations[language];

  const [rates, setRates] = useState<{
    USD?: number;
    EUR?: number;
  }>({});

  // Load exchange rates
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
        console.log('Daily offers currency error:', error);
      }
    };

    loadRates();

    return () => {
      active = false;
    };
  }, []);

  // Price conversion
  const formatPrice = (priceKzt: number) => {
    if (currency === 'KZT') {
      return `${priceKzt.toLocaleString('en-US')} ₸`;
    }

    const rate =
      currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `${priceKzt.toLocaleString('en-US')} ₸`;
    }

    const symbol = currency === 'USD' ? '$' : '€';

    return `${symbol}${(priceKzt * rate).toFixed(2)}`;
  };

  // Product names
  const offerNames: Record<string, string> = {
    cappuccino: t.cappuccino,
    latte: t.latte,
    combo: t.combo,
  };

  // Product descriptions
  const offerDescriptions: Record<string, string> = {
    cappuccinoDesc: t.cappuccinoDesc,
    latteDesc: t.latteDesc,
    comboDesc: t.comboDesc,
  };

  // Add discounted product
  const handleAddToCart = (offer: Offer) => {
    const discountedPrice = Math.round(
      offer.basePrice * (1 - offer.discount / 100)
    );

    const localizedName = `${offerNames[offer.name]} - ${t.badge}`;

    onAddToCart({
      name: localizedName,
      price: discountedPrice,
      icon: offer.icon,
    });

    Alert.alert('Coffee House ☕', t.added);
  };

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
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>🎁</Text>

          <Text style={styles.title}>
            {t.title}
          </Text>

          <Text style={styles.subtitle}>
            {t.subtitle}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          {t.available}
        </Text>

        {/* Offers */}
        {offers.map(offer => {
          const discountedPrice = Math.round(
            offer.basePrice * (1 - offer.discount / 100)
          );

          const savedAmount =
            offer.basePrice - discountedPrice;

          return (
            <View
              key={offer.id}
              style={styles.offerCard}
            >
              {/* Discount badge */}
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                  {offer.discount}%
                </Text>

                <Text style={styles.discountSmall}>
                  {t.discount}
                </Text>
              </View>

              {/* Product icon */}
              <View style={styles.productImage}>
                <Text style={styles.productIcon}>
                  {offer.icon}
                </Text>
              </View>

              {/* Product info */}
              <Text style={styles.productName}>
                {offerNames[offer.name]}
              </Text>

              <Text style={styles.productDescription}>
                {offerDescriptions[offer.description]}
              </Text>

              {/* Prices */}
              <View style={styles.priceBox}>
                <View>
                  <Text style={styles.oldPriceLabel}>
                    {t.original}
                  </Text>

                  <Text style={styles.oldPrice}>
                    {formatPrice(offer.basePrice)}
                  </Text>
                </View>

                <View style={styles.newPriceContainer}>
                  <Text style={styles.newPriceLabel}>
                    {t.price}
                  </Text>

                  <Text style={styles.newPrice}>
                    {formatPrice(discountedPrice)}
                  </Text>
                </View>
              </View>

              {/* Savings */}
              <View style={styles.savingsBox}>
                <Text style={styles.savingsText}>
                  {t.savings}: {formatPrice(savedAmount)}
                </Text>
              </View>

              {/* Add to cart */}
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToCart(offer)}
              >
                <Text style={styles.addButtonText}>
                  {t.add}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}

        <Text style={styles.footerText}>
          {t.empty}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
    paddingTop: 48,
  },

  backButton: {
    paddingHorizontal: 22,
    paddingVertical: 10,
  },

  backText: {
    color: '#CF2026',
    fontSize: 16,
    fontWeight: '600',
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  header: {
    backgroundColor: '#593820',
    borderRadius: 20,
    padding: 23,
    alignItems: 'center',
    marginTop: 12,
  },

  headerIcon: {
    fontSize: 48,
    marginBottom: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#E8D5C4',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 9,
  },

  sectionTitle: {
    color: '#352317',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 15,
  },

  offerCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 19,
    marginBottom: 18,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0E3D5',
  },

  discountBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#CF2026',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignItems: 'center',
  },

  discountText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  discountSmall: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },

  productImage: {
    height: 105,
    backgroundColor: '#F8EFE6',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 13,
  },

  productIcon: {
    fontSize: 60,
  },

  productName: {
    color: '#352317',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
  },

  productDescription: {
    color: '#8D7770',
    fontSize: 13,
    marginTop: 6,
  },

  priceBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },

  oldPriceLabel: {
    color: '#8D7770',
    fontSize: 11,
  },

  oldPrice: {
    color: '#999999',
    fontSize: 15,
    textDecorationLine: 'line-through',
    marginTop: 5,
  },

  newPriceContainer: {
    alignItems: 'flex-end',
  },

  newPriceLabel: {
    color: '#8D7770',
    fontSize: 11,
  },

  newPrice: {
    color: '#CF2026',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 5,
  },

  savingsBox: {
    backgroundColor: '#E9F6ED',
    padding: 11,
    borderRadius: 10,
    marginTop: 15,
  },

  savingsText: {
    color: '#18864B',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },

  addButton: {
    backgroundColor: '#593820',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  footerText: {
    color: '#8D7770',
    textAlign: 'center',
    fontSize: 13,
    marginVertical: 15,
  },
});
