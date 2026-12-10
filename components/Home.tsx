
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Product = {
  name: string;
  description: string;
  price: number;
  icon: string;
  category: string;
};

type HomeProps = {
  onLoyalty: () => void;
  onGiftCards: () => void;
  onFeedback: () => void;
  onSelectCoffee: () => void;
  onLogin: () => void;
  onSearch: () => void;
  onFavorites: () => void;
  onCurrency: () => void;
  onProfile: () => void;
  onOrderHistory: () => void;
  onNotifications: () => void;
  onCart: () => void;
  onAddToCart: (product: {
    name: string;
    price: number;
    icon: string;
  }) => void;
  cartCount: number;
  onSettings: () => void;
  onSupport: () => void;
  onAdminPanel: () => void;
  onDailyOffers: () => void;
};

const products: Product[] = [
  {
    name: 'Cappuccino',
    description: 'Rich and creamy coffee',
    price: 1500,
    icon: '☕',
    category: 'Coffee',
  },
  {
    name: 'Iced Latte',
    description: 'Cold refreshing coffee',
    price: 1800,
    icon: '🥤',
    category: 'Coffee',
  },
  {
    name: 'Espresso',
    description: 'Strong classic coffee',
    price: 1200,
    icon: '☕',
    category: 'Coffee',
  },
  {
    name: 'Green Tea',
    description: 'Fresh and relaxing tea',
    price: 1000,
    icon: '🍵',
    category: 'Tea',
  },
  {
    name: 'Chocolate Cake',
    description: 'Sweet chocolate dessert',
    price: 1700,
    icon: '🍰',
    category: 'Dessert',
  },
];

const categories = ['All', 'Coffee', 'Tea', 'Dessert'];

const translations = {
  English: {
    location: 'Almaty, Kazakhstan',
    greeting: 'Good morning! ☀️',
    drink: 'What would you like to drink today?',
    offer: 'Special Offer',
    discount: 'Get 20% off your first order!',
    orderNow: 'Order Now',
    categories: 'Categories',
    popular: 'Popular Drinks',
    add: '+ Add',
    services: 'More Services',
    currency: 'Currency',
    cart: 'Cart',
    login: 'Login',
    orders: 'Orders',
    rewards: 'Rewards',
    giftCards: 'Gift Cards',
    reviews: 'Reviews',
    profile: 'Profile',
    favorites: 'Favorites',
    settings: 'Settings',
    search: 'Search',
    support: 'Support',
    admin: 'Admin Panel',
    dailyOffers: 'Daily Offers',
    footer: 'Made with love for coffee lovers',
    all: 'All',
    coffee: 'Coffee',
    tea: 'Tea',
    dessert: 'Dessert',
    cappuccino: 'Cappuccino',
    icedLatte: 'Iced Latte',
    espresso: 'Espresso',
    greenTea: 'Green Tea',
    cake: 'Chocolate Cake',
    cappuccinoDesc: 'Rich and creamy coffee',
    icedLatteDesc: 'Cold refreshing coffee',
    espressoDesc: 'Strong classic coffee',
    greenTeaDesc: 'Fresh and relaxing tea',
    cakeDesc: 'Sweet chocolate dessert',
  },

  Русский: {
    location: 'Алматы, Казахстан',
    greeting: 'Доброе утро! ☀️',
    drink: 'Что хотите выпить сегодня?',
    offer: 'Специальное предложение',
    discount: 'Скидка 20% на первый заказ!',
    orderNow: 'Заказать',
    categories: 'Категории',
    popular: 'Популярные напитки',
    add: '+ Добавить',
    services: 'Другие услуги',
    currency: 'Валюта',
    cart: 'Корзина',
    login: 'Войти',
    orders: 'Заказы',
    rewards: 'Награды',
    giftCards: 'Подарочные карты',
    reviews: 'Отзывы',
    profile: 'Профиль',
    favorites: 'Избранное',
    settings: 'Настройки',
    search: 'Поиск',
    support: 'Поддержка',
    admin: 'Админ-панель',
    dailyOffers: 'Ежедневные акции',
    footer: 'Создано с любовью для любителей кофе',
    all: 'Все',
    coffee: 'Кофе',
    tea: 'Чай',
    dessert: 'Десерты',
    cappuccino: 'Капучино',
    icedLatte: 'Айс-латте',
    espresso: 'Эспрессо',
    greenTea: 'Зелёный чай',
    cake: 'Шоколадный торт',
    cappuccinoDesc: 'Насыщенный сливочный кофе',
    icedLatteDesc: 'Освежающий холодный кофе',
    espressoDesc: 'Крепкий классический кофе',
    greenTeaDesc: 'Свежий и лёгкий чай',
    cakeDesc: 'Сладкий шоколадный десерт',
  },

  Қазақша: {
    location: 'Алматы, Қазақстан',
    greeting: 'Қайырлы таң! ☀️',
    drink: 'Бүгін не ішкіңіз келеді?',
    offer: 'Арнайы ұсыныс',
    discount: 'Алғашқы тапсырысқа 20% жеңілдік!',
    orderNow: 'Тапсырыс беру',
    categories: 'Санаттар',
    popular: 'Танымал сусындар',
    add: '+ Қосу',
    services: 'Басқа қызметтер',
    currency: 'Валюта',
    cart: 'Себет',
    login: 'Кіру',
    orders: 'Тапсырыстар',
    rewards: 'Сыйлықтар',
    giftCards: 'Сыйлық карталары',
    reviews: 'Пікірлер',
    profile: 'Профиль',
    favorites: 'Таңдаулылар',
    settings: 'Баптаулар',
    search: 'Іздеу',
    support: 'Қолдау',
    admin: 'Әкімші панелі',
    dailyOffers: 'Күнделікті ұсыныстар',
    footer: 'Кофе сүйетіндерге арнап жасалды',
    all: 'Барлығы',
    coffee: 'Кофе',
    tea: 'Шай',
    dessert: 'Десерт',
    cappuccino: 'Капучино',
    icedLatte: 'Мұзды латте',
    espresso: 'Эспрессо',
    greenTea: 'Көк шай',
    cake: 'Шоколадты торт',
    cappuccinoDesc: 'Қою әрі кілегейлі кофе',
    icedLatteDesc: 'Салқын сергітетін кофе',
    espressoDesc: 'Қою классикалық кофе',
    greenTeaDesc: 'Жеңіл әрі сергітетін шай',
    cakeDesc: 'Тәтті шоколадты десерт',
  },
};

export default function Home({
  onLoyalty,
  onGiftCards,
  onFeedback,
  onSelectCoffee,
  onLogin,
  onSearch,
  onFavorites,
  onCurrency,
  onProfile,
  onOrderHistory,
  onNotifications,
  onCart,
  onAddToCart,
  cartCount,
  onSettings,
  onSupport,
  onAdminPanel,
  onDailyOffers,
}: HomeProps) {
  const [selectedCategory, setSelectedCategory] =
    useState('All');

  const [rates, setRates] = useState<{
    USD?: number;
    EUR?: number;
  }>({});

  const { language, currency } = useAppSettings();
  const t = translations[language];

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
        console.log('Home currency error:', error);
      }
    };

    loadRates();

    return () => {
      active = false;
    };
  }, []);

  const formatPrice = (priceKzt: number) => {
    if (currency === 'KZT') {
      return `₸ ${priceKzt.toLocaleString('en-US')}`;
    }

    const rate =
      currency === 'USD' ? rates.USD : rates.EUR;

    if (!rate) {
      return `₸ ${priceKzt.toLocaleString('en-US')}`;
    }

    const symbol = currency === 'USD' ? '$' : '€';

    return `${symbol} ${(priceKzt * rate).toFixed(2)}`;
  };

  const categoryLabels: Record<string, string> = {
    All: t.all,
    Coffee: t.coffee,
    Tea: t.tea,
    Dessert: t.dessert,
  };

  const productNames: Record<string, string> = {
    Cappuccino: t.cappuccino,
    'Iced Latte': t.icedLatte,
    Espresso: t.espresso,
    'Green Tea': t.greenTea,
    'Chocolate Cake': t.cake,
  };

  const productDescriptions: Record<string, string> = {
    Cappuccino: t.cappuccinoDesc,
    'Iced Latte': t.icedLatteDesc,
    Espresso: t.espressoDesc,
    'Green Tea': t.greenTeaDesc,
    'Chocolate Cake': t.cakeDesc,
  };

  const filteredProducts = products.filter(item =>
    selectedCategory === 'All' ||
    item.category === selectedCategory
  );

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTitle}>
            <Text style={styles.logo}>
              Coffee House ☕
            </Text>

            <Text style={styles.location}>
              📍 {t.location}
            </Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={onCart}
            >
              <View style={styles.cartIconWrap}>
                <Text style={styles.cartIcon}>🛒</Text>

                {cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {cartCount > 99 ? '99+' : cartCount}
                    </Text>
                  </View>
                )}
              </View>

              <Text style={styles.cartLabel}>
                {t.cart}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.alertButton}
              onPress={onNotifications}
            >
              <Text style={styles.alertIcon}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* GREETING */}
        <Text style={styles.title}>
          {t.greeting}
        </Text>

        <Text style={styles.subtitle}>
          {t.drink}
        </Text>

        {/* SPECIAL OFFER */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>
              {t.offer}
            </Text>

            <Text style={styles.bannerText}>
              {t.discount}
            </Text>

            <TouchableOpacity
              style={styles.orderButton}
              onPress={onSelectCoffee}
            >
              <Text style={styles.orderButtonText}>
                {t.orderNow}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.coffeeIcon}>☕</Text>
        </View>

        {/* CATEGORIES */}
        <Text style={styles.sectionTitle}>
          {t.categories}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View style={styles.categories}>
            {categories.map(item => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.category,
                  selectedCategory === item &&
                    styles.activeCategory,
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === item &&
                      styles.activeCategoryText,
                  ]}
                >
                  {categoryLabels[item]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* PRODUCTS */}
        <Text style={styles.sectionTitle}>
          {t.popular}
        </Text>

        <View style={styles.products}>
          {filteredProducts.map(item => (
            <View
              key={item.name}
              style={styles.product}
            >
              <Text style={styles.productIcon}>
                {item.icon}
              </Text>

              <Text style={styles.productName}>
                {productNames[item.name]}
              </Text>

              <Text style={styles.description}>
                {productDescriptions[item.name]}
              </Text>

              <Text style={styles.price}>
                {formatPrice(item.price)}
              </Text>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() =>
                  onAddToCart({
                    name: item.name,
                    price: item.price,
                    icon: item.icon,
                  })
                }
              >
                <Text style={styles.buttonText}>
                  {t.add}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* SERVICES */}
        <Text style={styles.sectionTitle}>
          {t.services}
        </Text>

        <View style={styles.services}>
          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onCurrency}
          >
            <Text style={styles.serviceIcon}>💱</Text>
            <Text style={styles.serviceText}>{t.currency}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onLogin}
          >
            <Text style={styles.serviceIcon}>🔐</Text>
            <Text style={styles.serviceText}>{t.login}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onOrderHistory}
          >
            <Text style={styles.serviceIcon}>📦</Text>
            <Text style={styles.serviceText}>{t.orders}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onLoyalty}
          >
            <Text style={styles.serviceIcon}>⭐</Text>
            <Text style={styles.serviceText}>{t.rewards}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onGiftCards}
          >
            <Text style={styles.serviceIcon}>🎁</Text>
            <Text style={styles.serviceText}>{t.giftCards}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onFeedback}
          >
            <Text style={styles.serviceIcon}>🌟</Text>
            <Text style={styles.serviceText}>{t.reviews}</Text>
          </TouchableOpacity>

          {/* DAILY OFFERS */}
          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onDailyOffers}
          >
            <Text style={styles.serviceIcon}>🔥</Text>
            <Text style={styles.serviceText}>
              {t.dailyOffers}
            </Text>
          </TouchableOpacity>

          {/* ADMIN PANEL */}
          <TouchableOpacity
            style={styles.serviceButton}
            onPress={onAdminPanel}
          >
            <Text style={styles.serviceIcon}>🛠️</Text>
            <Text style={styles.serviceText}>
              {t.admin}
            </Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Coffee House ☕
          </Text>

          <Text style={styles.footerSub}>
            {t.footer}
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity
          style={styles.bottomItem}
          onPress={onProfile}
        >
          <Text style={styles.bottomIcon}>👤</Text>
          <Text style={styles.bottomText}>{t.profile}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomItem}
          onPress={onFavorites}
        >
          <Text style={styles.bottomIcon}>❤️</Text>
          <Text style={styles.bottomText}>{t.favorites}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomItem}
          onPress={onSettings}
        >
          <Text style={styles.bottomIcon}>⚙️</Text>
          <Text style={styles.bottomText}>{t.settings}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomItem}
          onPress={onSearch}
        >
          <Text style={styles.bottomIcon}>🔍</Text>
          <Text style={styles.bottomText}>{t.search}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomItem}
          onPress={onSupport}
        >
          <Text style={styles.bottomIcon}>💬</Text>
          <Text style={styles.bottomText}>{t.support}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
  },

  scroll: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 45,
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    flex: 1,
  },

  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#593820',
  },

  location: {
    color: '#999',
    marginTop: 7,
    fontSize: 13,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  cartButton: {
    backgroundColor: '#F0E3D5',
    height: 48,
    minWidth: 78,
    paddingHorizontal: 9,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },

  cartIconWrap: {
    position: 'relative',
  },

  cartIcon: {
    fontSize: 20,
  },

  cartBadge: {
    position: 'absolute',
    top: -8,
    right: -9,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: '#CF2026',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },

  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  cartLabel: {
    color: '#593820',
    fontSize: 11,
    fontWeight: '600',
  },

  alertButton: {
    backgroundColor: '#F0E3D5',
    width: 48,
    height: 48,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertIcon: {
    fontSize: 23,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#352317',
  },

  subtitle: {
    fontSize: 15,
    color: '#888',
    marginTop: 8,
    marginBottom: 22,
  },

  banner: {
    backgroundColor: '#593820',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bannerContent: {
    flex: 1,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  bannerText: {
    color: '#E8D5C4',
    marginTop: 8,
    fontSize: 13,
  },

  coffeeIcon: {
    fontSize: 55,
  },

  orderButton: {
    backgroundColor: '#D6A36A',
    padding: 11,
    borderRadius: 10,
    marginTop: 15,
    alignSelf: 'flex-start',
  },

  orderButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#352317',
    marginTop: 28,
    marginBottom: 15,
  },

  categories: {
    flexDirection: 'row',
    gap: 10,
  },

  category: {
    backgroundColor: '#F0E3D5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  activeCategory: {
    backgroundColor: '#593820',
  },

  categoryText: {
    color: '#593820',
    fontWeight: '600',
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  products: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 15,
    marginBottom: 10,
  },

  product: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 15,
    borderRadius: 18,
    elevation: 3,
  },

  productIcon: {
    fontSize: 45,
    textAlign: 'center',
    marginBottom: 12,
  },

  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#352317',
  },

  description: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#593820',
    marginTop: 12,
  },

  addButton: {
    backgroundColor: '#593820',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  services: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  serviceButton: {
    width: '31%',
    backgroundColor: '#F0E3D5',
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderRadius: 13,
    alignItems: 'center',
  },

  serviceIcon: {
    fontSize: 23,
    marginBottom: 6,
  },

  serviceText: {
    color: '#593820',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 25,
    paddingBottom: 30,
  },

  footerText: {
    color: '#593820',
    fontSize: 18,
    fontWeight: 'bold',
  },

  footerSub: {
    color: '#999',
    marginTop: 5,
    fontSize: 12,
  },

  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EADCCF',
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 5,
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  bottomItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomIcon: {
    fontSize: 21,
    marginBottom: 4,
  },

  bottomText: {
    color: '#593820',
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
});
