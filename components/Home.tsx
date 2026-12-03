import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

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
  onSettings: () => void;
  onSupport: () => void;
};

const categories = ['All', 'Coffee', 'Tea', 'Dessert'];

const products = [
  { name: 'Cappuccino', description: 'Rich and creamy coffee', price: 1500, icon: '☕', category: 'Coffee' },
  { name: 'Iced Latte', description: 'Cold refreshing coffee', price: 1800, icon: '🥤', category: 'Coffee' },
  { name: 'Espresso', description: 'Strong classic coffee', price: 1200, icon: '☕', category: 'Coffee' },
  { name: 'Green Tea', description: 'Fresh and relaxing tea', price: 1000, icon: '🍵', category: 'Tea' },
  { name: 'Chocolate Cake', description: 'Sweet chocolate dessert', price: 1700, icon: '🍰', category: 'Dessert' },
];

const translations = {
  English: {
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
    footer: 'Made with love for coffee lovers',
    all: 'All',
    coffee: 'Coffee',
    tea: 'Tea',
    dessert: 'Dessert',
    cappuccino: 'Rich and creamy coffee',
    icedLatte: 'Cold refreshing coffee',
    espresso: 'Strong classic coffee',
    greenTea: 'Fresh and relaxing tea',
    cake: 'Sweet chocolate dessert',
  },
  Русский: {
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
    footer: 'Создано с любовью для любителей кофе',
    all: 'Все',
    coffee: 'Кофе',
    tea: 'Чай',
    dessert: 'Десерты',
    cappuccino: 'Насыщенный сливочный кофе',
    icedLatte: 'Освежающий холодный кофе',
    espresso: 'Крепкий классический кофе',
    greenTea: 'Свежий и расслабляющий чай',
    cake: 'Сладкий шоколадный десерт',
  },
  Қазақша: {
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
    footer: 'Кофе сүйетіндерге арнап жасалды',
    all: 'Барлығы',
    coffee: 'Кофе',
    tea: 'Шай',
    dessert: 'Десерт',
    cappuccino: 'Қою әрі кілегейлі кофе',
    icedLatte: 'Салқын сергітетін кофе',
    espresso: 'Қою классикалық кофе',
    greenTea: 'Жаңа әрі жеңіл шай',
    cake: 'Тәтті шоколадты десерт',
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
  onSettings,
  onSupport,
}: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [rates, setRates] = useState<{ USD?: number; EUR?: number }>({});
  const { language, currency } = useAppSettings();
  const t = translations[language];

  useEffect(() => {
    let active = true;

    const loadRates = async () => {
      try {
        const response = await fetch('https://open.er-api.com/v6/latest/KZT');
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

  const formatPrice = (priceKzt: number) => {
    if (currency === 'KZT') {
      return `₸ ${priceKzt.toLocaleString('en-US')}`;
    }

    const rate = currency === 'USD' ? rates.USD : rates.EUR;
    if (!rate) {
      return `₸ ${priceKzt.toLocaleString('en-US')}`;
    }

    const converted = priceKzt * rate;
    const symbol = currency === 'USD' ? '$' : '€';
    return `${symbol} ${converted.toFixed(2)}`;
  };

  const categoryLabels: Record<string, string> = {
    All: t.all,
    Coffee: t.coffee,
    Tea: t.tea,
    Dessert: t.dessert,
  };

  const productDescriptions: Record<string, string> = {
    Cappuccino: t.cappuccino,
    'Iced Latte': t.icedLatte,
    Espresso: t.espresso,
    'Green Tea': t.greenTea,
    'Chocolate Cake': t.cake,
  };

  const filteredProducts = products.filter(item =>
    selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>Coffee House ☕</Text>
            <Text style={styles.location}>📍 Almaty, Kazakhstan</Text>
          </View>

          <TouchableOpacity style={styles.alertButton} onPress={onNotifications}>
            <Text style={styles.alertIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{t.greeting}</Text>
        <Text style={styles.subtitle}>{t.drink}</Text>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{t.offer}</Text>
            <Text style={styles.bannerText}>{t.discount}</Text>

            <TouchableOpacity style={styles.orderButton} onPress={onSelectCoffee}>
              <Text style={styles.orderButtonText}>{t.orderNow}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.coffeeIcon}>☕</Text>
        </View>

        <Text style={styles.sectionTitle}>{t.categories}</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categories}>
            {categories.map(item => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.category,
                  selectedCategory === item && styles.activeCategory,
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === item && styles.activeCategoryText,
                  ]}
                >
                  {categoryLabels[item]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <Text style={styles.sectionTitle}>{t.popular}</Text>

        <View style={styles.products}>
          {filteredProducts.map(item => (
            <View key={item.name} style={styles.product}>
              <Text style={styles.productIcon}>{item.icon}</Text>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.description}>
                {productDescriptions[item.name]}
              </Text>
              <Text style={styles.price}>{formatPrice(item.price)}</Text>

              <TouchableOpacity style={styles.addButton} onPress={onSelectCoffee}>
                <Text style={styles.buttonText}>{t.add}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>{t.services}</Text>

        <View style={styles.services}>
          <TouchableOpacity style={styles.serviceButton} onPress={onCurrency}>
            <Text style={styles.serviceIcon}>💱</Text>
            <Text style={styles.serviceText}>{t.currency}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceButton} onPress={onLogin}>
            <Text style={styles.serviceIcon}>🔐</Text>
            <Text style={styles.serviceText}>{t.login}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceButton} onPress={onOrderHistory}>
            <Text style={styles.serviceIcon}>📦</Text>
            <Text style={styles.serviceText}>{t.orders}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceButton} onPress={onLoyalty}>
            <Text style={styles.serviceIcon}>⭐</Text>
            <Text style={styles.serviceText}>{t.rewards}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceButton} onPress={onGiftCards}>
            <Text style={styles.serviceIcon}>🎁</Text>
            <Text style={styles.serviceText}>{t.giftCards}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceButton} onPress={onFeedback}>
            <Text style={styles.serviceIcon}>🌟</Text>
            <Text style={styles.serviceText}>{t.reviews}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Coffee House ☕</Text>
          <Text style={styles.footerSub}>{t.footer}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.bottomItem} onPress={onProfile}>
          <Text style={styles.bottomIcon}>👤</Text>
          <Text style={styles.bottomText}>{t.profile}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem} onPress={onFavorites}>
          <Text style={styles.bottomIcon}>❤️</Text>
          <Text style={styles.bottomText}>{t.favorites}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem} onPress={onSettings}>
          <Text style={styles.bottomIcon}>⚙️</Text>
          <Text style={styles.bottomText}>{t.settings}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem} onPress={onSearch}>
          <Text style={styles.bottomIcon}>🔍</Text>
          <Text style={styles.bottomText}>{t.search}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem} onPress={onSupport}>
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
    color: '#FFF',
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
    color: '#FFF',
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
    color: '#FFF',
  },

  products: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 10,
  },

  product: {
    backgroundColor: '#FFF',
    width: '47%',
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
    color: '#FFF',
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
    backgroundColor: '#FFF',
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
  },
});
