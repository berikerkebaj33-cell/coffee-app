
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

type Category = 'Coffee' | 'Tea' | 'Dessert';

type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  icon: string;
};

type Props = {
  onBack: () => void;
};

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Cappuccino',
    price: 1500,
    category: 'Coffee',
    icon: '☕',
  },
  {
    id: '2',
    name: 'Iced Latte',
    price: 1800,
    category: 'Coffee',
    icon: '🥤',
  },
  {
    id: '3',
    name: 'Espresso',
    price: 1200,
    category: 'Coffee',
    icon: '☕',
  },
  {
    id: '4',
    name: 'Green Tea',
    price: 1000,
    category: 'Tea',
    icon: '🍵',
  },
  {
    id: '5',
    name: 'Chocolate Cake',
    price: 1700,
    category: 'Dessert',
    icon: '🍰',
  },
];

const translations = {
  English: {
    back: 'Back',
    title: 'Admin Panel',
    subtitle: 'Manage your coffee shop',
    products: 'Total Products',
    catalogValue: 'Catalog Value',
    average: 'Average Price',
    addTitle: 'Add New Product',
    editTitle: 'Edit Product',
    productName: 'Product Name',
    price: 'Price (KZT)',
    category: 'Category',
    coffee: 'Coffee',
    tea: 'Tea',
    dessert: 'Dessert',
    add: 'Add Product',
    save: 'Save Changes',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    emptyName: 'Enter product name.',
    invalidPrice: 'Enter a valid price greater than zero.',
    added: 'Product added successfully!',
    updated: 'Product updated successfully!',
    deleted: 'Product deleted successfully!',
    confirmDelete: 'Delete this product?',
    yesDelete: 'Delete',
    no: 'Cancel',
    productList: 'Product List',
    noProducts: 'No products yet.',
    salesTitle: 'Sales Analytics',
    salesNote: 'Real sales statistics will appear after connecting an order database.',
    placeholderName: 'Example: Cappuccino',
    placeholderPrice: 'Example: 1500',
  },

  Русский: {
    back: 'Назад',
    title: 'Панель администратора',
    subtitle: 'Управление кофейней',
    products: 'Всего товаров',
    catalogValue: 'Стоимость каталога',
    average: 'Средняя цена',
    addTitle: 'Добавить товар',
    editTitle: 'Изменить товар',
    productName: 'Название товара',
    price: 'Цена (KZT)',
    category: 'Категория',
    coffee: 'Кофе',
    tea: 'Чай',
    dessert: 'Десерт',
    add: 'Добавить товар',
    save: 'Сохранить изменения',
    cancel: 'Отмена',
    edit: 'Изменить',
    delete: 'Удалить',
    emptyName: 'Введите название товара.',
    invalidPrice: 'Введите корректную цену больше нуля.',
    added: 'Товар успешно добавлен!',
    updated: 'Товар успешно изменён!',
    deleted: 'Товар удалён!',
    confirmDelete: 'Удалить этот товар?',
    yesDelete: 'Удалить',
    no: 'Отмена',
    productList: 'Список товаров',
    noProducts: 'Товаров пока нет.',
    salesTitle: 'Аналитика продаж',
    salesNote: 'Реальная статистика продаж появится после подключения базы заказов.',
    placeholderName: 'Например: Капучино',
    placeholderPrice: 'Например: 1500',
  },

  Қазақша: {
    back: 'Артқа',
    title: 'Әкімші панелі',
    subtitle: 'Кофехананы басқару',
    products: 'Өнімдер саны',
    catalogValue: 'Каталог құны',
    average: 'Орташа баға',
    addTitle: 'Жаңа өнім қосу',
    editTitle: 'Өнімді өзгерту',
    productName: 'Өнім атауы',
    price: 'Бағасы (KZT)',
    category: 'Санаты',
    coffee: 'Кофе',
    tea: 'Шай',
    dessert: 'Десерт',
    add: 'Өнім қосу',
    save: 'Өзгерістерді сақтау',
    cancel: 'Бас тарту',
    edit: 'Өзгерту',
    delete: 'Өшіру',
    emptyName: 'Өнім атауын енгізіңіз.',
    invalidPrice: 'Нөлден жоғары дұрыс баға енгізіңіз.',
    added: 'Өнім сәтті қосылды!',
    updated: 'Өнім сәтті өзгертілді!',
    deleted: 'Өнім өшірілді!',
    confirmDelete: 'Бұл өнімді өшіресіз бе?',
    yesDelete: 'Өшіру',
    no: 'Бас тарту',
    productList: 'Өнімдер тізімі',
    noProducts: 'Әзірге өнім жоқ.',
    salesTitle: 'Сатылым статистикасы',
    salesNote: 'Нақты сатылым статистикасы тапсырыстар базасы қосылғаннан кейін көрсетіледі.',
    placeholderName: 'Мысалы: Капучино',
    placeholderPrice: 'Мысалы: 1500',
  },
};

const categoryIcons: Record<Category, string> = {
  Coffee: '☕',
  Tea: '🍵',
  Dessert: '🍰',
};

export default function AdminPanel({ onBack }: Props) {
  const { language, currency } = useAppSettings();
  const t = translations[language];

  const [products, setProducts] = useState<Product[]>(
    initialProducts
  );

  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<Category>('Coffee');

  const [editingId, setEditingId] = useState<string | null>(null);

  const [rates, setRates] = useState<{
    USD?: number;
    EUR?: number;
  }>({});

  // Currency rates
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
        console.log('Admin currency error:', error);
      }
    };

    loadRates();

    return () => {
      active = false;
    };
  }, []);

  // Format currency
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

  // Product statistics
  const catalogValue = products.reduce(
    (sum, product) => sum + product.price,
    0
  );

  const averagePrice =
    products.length > 0
      ? catalogValue / products.length
      : 0;

  // Reset form
  const resetForm = () => {
    setProductName('');
    setProductPrice('');
    setSelectedCategory('Coffee');
    setEditingId(null);
  };

  // Add or edit product
  const handleSubmit = () => {
    const name = productName.trim();
    const price = Number(productPrice.replace(',', '.'));

    if (!name) {
      Alert.alert('Coffee House ☕', t.emptyName);
      return;
    }

    if (
      !Number.isFinite(price) ||
      price <= 0
    ) {
      Alert.alert('Coffee House ☕', t.invalidPrice);
      return;
    }

    if (editingId) {
      setProducts(current =>
        current.map(product =>
          product.id === editingId
            ? {
                ...product,
                name,
                price,
                category: selectedCategory,
                icon: categoryIcons[selectedCategory],
              }
            : product
        )
      );

      Alert.alert('Coffee House ☕', t.updated);
    } else {
      const newProduct: Product = {
        id: `admin-${Date.now()}`,
        name,
        price,
        category: selectedCategory,
        icon: categoryIcons[selectedCategory],
      };

      setProducts(current => [
        newProduct,
        ...current,
      ]);

      Alert.alert('Coffee House ☕', t.added);
    }

    resetForm();
  };

  // Edit product
  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setProductName(product.name);
    setProductPrice(String(product.price));
    setSelectedCategory(product.category);
  };

  // Delete product
  const handleDelete = (product: Product) => {
    Alert.alert(
      'Coffee House ☕',
      `${t.confirmDelete}\n${product.name}`,
      [
        {
          text: t.no,
          style: 'cancel',
        },
        {
          text: t.yesDelete,
          style: 'destructive',
          onPress: () => {
            setProducts(current =>
              current.filter(item => item.id !== product.id)
            );

            if (editingId === product.id) {
              resetForm();
            }

            Alert.alert('Coffee House ☕', t.deleted);
          },
        },
      ]
    );
  };

  // Category title
  const categoryLabel = (category: Category) => {
    if (category === 'Coffee') return t.coffee;
    if (category === 'Tea') return t.tea;
    return t.dessert;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>
            ← {t.back}
          </Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          {t.title}
        </Text>

        <Text style={styles.subtitle}>
          {t.subtitle}
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📦</Text>
            <Text style={styles.statValue}>
              {products.length}
            </Text>
            <Text style={styles.statLabel}>
              {t.products}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>💰</Text>
            <Text style={styles.statValueSmall}>
              {formatPrice(catalogValue)}
            </Text>
            <Text style={styles.statLabel}>
              {t.catalogValue}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📊</Text>
            <Text style={styles.statValueSmall}>
              {formatPrice(averagePrice)}
            </Text>
            <Text style={styles.statLabel}>
              {t.average}
            </Text>
          </View>
        </View>

        {/* Add / Edit Form */}
        <View style={styles.form}>
          <Text style={styles.sectionTitle}>
            {editingId ? t.editTitle : t.addTitle}
          </Text>

          <Text style={styles.label}>
            {t.productName}
          </Text>

          <TextInput
            style={styles.input}
            value={productName}
            onChangeText={setProductName}
            placeholder={t.placeholderName}
            placeholderTextColor="#A8958C"
            maxLength={50}
          />

          <Text style={styles.label}>
            {t.price}
          </Text>

          <TextInput
            style={styles.input}
            value={productPrice}
            onChangeText={setProductPrice}
            placeholder={t.placeholderPrice}
            placeholderTextColor="#A8958C"
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>
            {t.category}
          </Text>

          <View style={styles.categoryRow}>
            {(['Coffee', 'Tea', 'Dessert'] as Category[]).map(
              category => {
                const selected =
                  selectedCategory === category;

                const label = categoryLabel(category);

                return (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryButton,
                      selected && styles.categoryActive,
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.categoryTextActive,
                      ]}
                    >
                      {categoryIcons[category]} {label}
                    </Text>
                  </TouchableOpacity>
                );
              }
            )}
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitText}>
              {editingId ? t.save : t.add}
            </Text>
          </TouchableOpacity>

          {editingId && (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={resetForm}
            >
              <Text style={styles.cancelText}>
                {t.cancel}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Product List */}
        <Text style={styles.sectionTitle}>
          {t.productList}
        </Text>

        {products.length === 0 ? (
          <Text style={styles.emptyText}>
            {t.noProducts}
          </Text>
        ) : (
          products.map(product => (
            <View
              key={product.id}
              style={styles.productCard}
            >
              <Text style={styles.productIcon}>
                {product.icon}
              </Text>

              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  {product.name}
                </Text>

                <Text style={styles.productCategory}>
                  {categoryLabel(product.category)}
                </Text>

                <Text style={styles.productPrice}>
                  {formatPrice(product.price)}
                </Text>
              </View>

              <View style={styles.productActions}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEdit(product)}
                >
                  <Text style={styles.actionText}>
                    ✏️ {t.edit}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(product)}
                >
                  <Text style={styles.deleteText}>
                    🗑️ {t.delete}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {/* Sales Analytics Notice */}
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsTitle}>
            📈 {t.salesTitle}
          </Text>

          <Text style={styles.analyticsText}>
            {t.salesNote}
          </Text>
        </View>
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

  header: {
    paddingHorizontal: 22,
    paddingBottom: 15,
  },

  backText: {
    color: '#CF2026',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 18,
  },

  title: {
    color: '#352317',
    fontSize: 27,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 13,
    color: '#8D7770',
    marginTop: 6,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 35,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 22,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 7,
    alignItems: 'center',
    elevation: 2,
  },

  statIcon: {
    fontSize: 23,
    marginBottom: 8,
  },

  statValue: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#593820',
  },

  statValueSmall: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#593820',
    textAlign: 'center',
  },

  statLabel: {
    fontSize: 10,
    color: '#8D7770',
    marginTop: 6,
    textAlign: 'center',
  },

  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
    elevation: 2,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#352317',
    marginBottom: 15,
  },

  label: {
    color: '#593820',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 7,
  },

  input: {
    backgroundColor: '#FFF9F2',
    borderWidth: 1,
    borderColor: '#EADFD8',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
    color: '#352317',
    fontSize: 14,
  },

  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 3,
  },

  categoryButton: {
    backgroundColor: '#F0E3D5',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  categoryActive: {
    backgroundColor: '#593820',
  },

  categoryText: {
    color: '#593820',
    fontSize: 12,
    fontWeight: '600',
  },

  categoryTextActive: {
    color: '#FFFFFF',
  },

  submitButton: {
    backgroundColor: '#CF2026',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },

  submitText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  cancelButton: {
    padding: 12,
    alignItems: 'center',
    marginTop: 5,
  },

  cancelText: {
    color: '#8D7770',
    fontWeight: '600',
  },

  emptyText: {
    color: '#8D7770',
    textAlign: 'center',
    padding: 25,
  },

  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 13,
    marginBottom: 11,
    elevation: 2,
  },

  productIcon: {
    fontSize: 34,
    marginRight: 11,
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    color: '#352317',
    fontSize: 15,
    fontWeight: 'bold',
  },

  productCategory: {
    color: '#8D7770',
    fontSize: 11,
    marginTop: 4,
  },

  productPrice: {
    color: '#593820',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
  },

  productActions: {
    alignItems: 'flex-end',
    gap: 8,
  },

  editButton: {
    backgroundColor: '#F0E3D5',
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 8,
  },

  actionText: {
    color: '#593820',
    fontSize: 11,
    fontWeight: '600',
  },

  deleteButton: {
    backgroundColor: '#FCE8E8',
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 8,
  },

  deleteText: {
    color: '#CF2026',
    fontSize: 11,
    fontWeight: '600',
  },

  analyticsCard: {
    backgroundColor: '#F0E3D5',
    borderRadius: 15,
    padding: 17,
    marginTop: 15,
  },

  analyticsTitle: {
    color: '#593820',
    fontSize: 17,
    fontWeight: 'bold',
  },

  analyticsText: {
    color: '#8D7770',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
});
