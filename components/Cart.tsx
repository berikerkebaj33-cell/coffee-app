
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type CartItem = {
  id: string;
  name: string;
  price: number;
  icon: string;
  quantity: number;
  details?: string[];
};

type Props = {
  items: CartItem[];
  onBack: () => void;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  onPromoPress: () => void;
  discountAmount: number;
  promoCode: string;
};

const translations = {
  English: {
    title: 'My Cart',
    empty: 'Your cart is empty',
    subtitle: 'Add some delicious coffee!',
    subtotal: 'Subtotal',
    discount: 'Discount',
    total: 'Total',
    checkout: 'Checkout',
    back: 'Back',
    remove: 'Remove',
    items: 'items',
    promo: 'Apply Promo Code',
    applied: 'Promo code applied',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    regular: 'Regular milk',
    oat: 'Oat milk',
    almond: 'Almond milk',
    none: 'No syrup',
    vanilla: 'Vanilla',
    caramel: 'Caramel',
    chocolate: 'Chocolate',
    noSugar: 'No sugar',
    halfSugar: 'Half sugar',
    fullSugar: 'Regular sugar',
  },

  Русский: {
    title: 'Моя корзина',
    empty: 'Корзина пуста',
    subtitle: 'Добавьте вкусный кофе!',
    subtotal: 'Сумма заказа',
    discount: 'Скидка',
    total: 'Итого',
    checkout: 'Оформить заказ',
    back: 'Назад',
    remove: 'Удалить',
    items: 'тов.',
    promo: 'Применить промокод',
    applied: 'Промокод применён',
    small: 'Маленький',
    medium: 'Средний',
    large: 'Большой',
    regular: 'Обычное молоко',
    oat: 'Овсяное молоко',
    almond: 'Миндальное молоко',
    none: 'Без сиропа',
    vanilla: 'Ваниль',
    caramel: 'Карамель',
    chocolate: 'Шоколад',
    noSugar: 'Без сахара',
    halfSugar: 'Половина сахара',
    fullSugar: 'Обычный сахар',
  },

  Қазақша: {
    title: 'Менің себетім',
    empty: 'Себетіңіз бос',
    subtitle: 'Дәмді кофе қосыңыз!',
    subtotal: 'Тапсырыс сомасы',
    discount: 'Жеңілдік',
    total: 'Жалпы',
    checkout: 'Тапсырыс беру',
    back: 'Артқа',
    remove: 'Өшіру',
    items: 'өнім',
    promo: 'Промокод қолдану',
    applied: 'Промокод қолданылды',
    small: 'Кіші',
    medium: 'Орташа',
    large: 'Үлкен',
    regular: 'Кәдімгі сүт',
    oat: 'Сұлы сүті',
    almond: 'Бадам сүті',
    none: 'Сиропсыз',
    vanilla: 'Ваниль',
    caramel: 'Карамель',
    chocolate: 'Шоколад',
    noSugar: 'Қантсыз',
    halfSugar: 'Жарты қант',
    fullSugar: 'Қалыпты қант',
  },
};

export default function Cart({
  items,
  onBack,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
  onPromoPress,
  discountAmount,
  promoCode,
}: Props) {
  const { language, currency } = useAppSettings();
  const t = translations[language];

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
        console.log('Cart currency error:', error);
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

    const rate =
      currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `${price.toLocaleString('en-US')} ₸`;
    }

    const symbol = currency === 'USD' ? '$' : '€';

    return `${symbol}${(price * rate).toFixed(2)}`;
  };

  const detailLabels: Record<string, string> = {
    Small: t.small,
    Medium: t.medium,
    Large: t.large,
    Regular: t.regular,
    Oat: t.oat,
    Almond: t.almond,
    None: t.none,
    Vanilla: t.vanilla,
    Caramel: t.caramel,
    Chocolate: t.chocolate,
    '0%': t.noSugar,
    '50%': t.halfSugar,
    '100%': t.fullSugar,
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const safeDiscount = Math.min(
    Math.max(0, discountAmount),
    subtotal
  );

  const total = subtotal - safeDiscount;

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      {/* Back */}
      <TouchableOpacity
        onPress={onBack}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← {t.back}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{t.title}</Text>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.empty}>{t.empty}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {items.map(item => (
            <View style={styles.item} key={item.id}>
              <Text style={styles.productIcon}>
                {item.icon}
              </Text>

              <View style={styles.itemDetails}>
                <Text style={styles.name}>
                  {item.name}
                </Text>

                {!!item.details?.length && (
                  <Text style={styles.details}>
                    {item.details
                      .map(detail => detailLabels[detail] || detail)
                      .join(' • ')}
                  </Text>
                )}

                <Text style={styles.price}>
                  {formatPrice(item.price)}
                </Text>

                <TouchableOpacity
                  onPress={() => onRemove(item.id)}
                >
                  <Text style={styles.remove}>
                    {t.remove}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.quantity}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => onDecrease(item.id)}
                >
                  <Text style={styles.quantityButtonText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.quantityText}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => onIncrease(item.id)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Bottom summary */}
      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.promoButton}
          onPress={onPromoPress}
        >
          <Text style={styles.promoIcon}>🎟️</Text>

          <View style={styles.promoInfo}>
            <Text style={styles.promoTitle}>
              {promoCode ? t.applied : t.promo}
            </Text>

            {promoCode ? (
              <Text style={styles.promoCode}>
                {promoCode}
              </Text>
            ) : null}
          </View>

          <Text style={styles.promoArrow}>→</Text>
        </TouchableOpacity>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            {t.subtotal}
          </Text>

          <Text style={styles.summaryValue}>
            {formatPrice(subtotal)}
          </Text>
        </View>

        {safeDiscount > 0 && (
          <View style={styles.summaryRow}>
            <Text style={styles.discountLabel}>
              {t.discount}
            </Text>

            <Text style={styles.discountValue}>
              -{formatPrice(safeDiscount)}
            </Text>
          </View>
        )}

        <View style={styles.summaryRow}>
          <Text style={styles.itemCount}>
            {totalQuantity} {t.items}
          </Text>

          <Text style={styles.total}>
            {t.total}: {formatPrice(total)}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.checkoutButton,
            items.length === 0 && styles.disabled,
          ]}
          disabled={items.length === 0}
          onPress={onCheckout}
        >
          <Text style={styles.checkoutText}>
            {t.checkout}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F5',
    paddingHorizontal: 22,
    paddingTop: 55,
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 22,
  },

  backText: {
    fontSize: 16,
    color: '#CF2026',
    fontWeight: '600',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B241C',
    marginBottom: 20,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 50,
  },

  emptyIcon: {
    fontSize: 65,
    marginBottom: 15,
  },

  empty: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#3B241C',
  },

  subtitle: {
    fontSize: 14,
    color: '#8D7770',
    marginTop: 8,
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingBottom: 15,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 2,
  },

  productIcon: {
    fontSize: 34,
    marginRight: 12,
  },

  itemDetails: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3B241C',
  },

  details: {
    fontSize: 11,
    color: '#8D7770',
    marginTop: 5,
    lineHeight: 16,
  },

  price: {
    color: '#8D7770',
    marginTop: 5,
    fontSize: 13,
  },

  remove: {
    color: '#CF2026',
    marginTop: 7,
    fontSize: 12,
  },

  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginLeft: 8,
  },

  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: '#F0E3D5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quantityButtonText: {
    fontSize: 20,
    color: '#593820',
    fontWeight: 'bold',
  },

  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3B241C',
  },

  bottom: {
    borderTopWidth: 1,
    borderTopColor: '#EADFD8',
    paddingTop: 13,
    paddingBottom: 22,
  },

  promoButton: {
    backgroundColor: '#F0E3D5',
    borderRadius: 13,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  promoIcon: {
    fontSize: 25,
    marginRight: 12,
  },

  promoInfo: {
    flex: 1,
  },

  promoTitle: {
    color: '#593820',
    fontSize: 14,
    fontWeight: 'bold',
  },

  promoCode: {
    color: '#8D7770',
    fontSize: 12,
    marginTop: 3,
  },

  promoArrow: {
    color: '#593820',
    fontSize: 22,
    fontWeight: 'bold',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  summaryLabel: {
    fontSize: 13,
    color: '#8D7770',
  },

  summaryValue: {
    fontSize: 14,
    color: '#3B241C',
    fontWeight: '600',
  },

  discountLabel: {
    fontSize: 13,
    color: '#18864B',
  },

  discountValue: {
    fontSize: 14,
    color: '#18864B',
    fontWeight: 'bold',
  },

  itemCount: {
    color: '#8D7770',
    fontSize: 13,
  },

  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3B241C',
  },

  checkoutButton: {
    backgroundColor: '#CF2026',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 5,
  },

  disabled: {
    opacity: 0.4,
  },

  checkoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
