
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import { SettingsProvider } from './context/SettingsContext';

// Main components
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import DetailItem from './components/DetailItem';
import Order from './components/Order';
import Delivery from './components/Delivery';
import Cart from './components/Cart';
import CustomizeCoffee from './components/CustomizeCoffee';
import type { CustomizedCartItem } from './components/CustomizeCoffee';
import PromoCode from './components/PromoCode';

// Additional screens
import AdminPanel from './screens/AdminPanel';
import DailyOffers from './screens/DailyOffers';

// Login components
import Login from './components/Login';
import SignUp from './components/SignUp';
import ForgotPassword from './components/ForgotPassword';
import Search from './components/Search';
import Favorites from './components/Favorites';

// Delivery components
import Address from './components/Address';
import MapPicker from './components/MapPicker';
import Payment from './components/Payment';
import OrderTracking from './components/OrderTracking';
import OrderSuccess from './components/OrderSuccess';

// Currency
import Currency from './components/Currency';

// Nurasyl's screens
import Profile from './screens/Profile';
import OrderHistory from './screens/OrderHistory';
import Notifications from './screens/Notifications';
import Settings from './screens/Settings';
import Support from './screens/Support';

// Nurbek's screens
import LoyaltyRewards from './screens/LoyaltyRewards';
import GiftCards from './screens/GiftCards';
import FeedbackReviews from './screens/FeedbackReviews';

type Screen =
  | 'onboarding'
  | 'home'
  | 'detail'
  | 'customize'
  | 'order'
  | 'delivery'
  | 'cart'
  | 'promo'
  | 'admin'
  | 'offers'
  | 'login'
  | 'signup'
  | 'forgot'
  | 'search'
  | 'favorites'
  | 'address'
  | 'map'
  | 'payment'
  | 'tracking'
  | 'success'
  | 'currency'
  | 'profile'
  | 'orderHistory'
  | 'notifications'
  | 'settings'
  | 'support'
  | 'loyalty'
  | 'giftCards'
  | 'feedback';

type CartItem = {
  id: string;
  name: string;
  price: number;
  icon: string;
  quantity: number;
  details?: string[];
};

type HomeProduct = {
  name: string;
  price: number;
  icon: string;
};

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>('onboarding');

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoCode, setPromoCode] = useState('');

  const [addressBackScreen, setAddressBackScreen] =
    useState<Screen>('order');

  const cartSubtotalKzt = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const clearPromo = () => {
    setDiscountAmount(0);
    setPromoCode('');
  };

  // Add regular or offer product
  const addToCart = (product: HomeProduct) => {
    const id = `standard:${product.name}`;

    setCartItems(currentItems => {
      const existingItem = currentItems.find(
        item => item.id === id
      );

      if (existingItem) {
        return currentItems.map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentItems,
        { ...product, id, quantity: 1 },
      ];
    });
  };

  // Add customized coffee
  const addCustomizedToCart = (
    product: CustomizedCartItem
  ) => {
    setCartItems(currentItems => [
      ...currentItems,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        icon: '☕',
        details: product.details,
      },
    ]);
  };

  // Increase quantity
  const increaseCartItem = (id: string) => {
    setCartItems(currentItems =>
      currentItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseCartItem = (id: string) => {
    const existingItem = cartItems.find(
      item => item.id === id
    );

    if (!existingItem) return;

    if (
      cartItems.length === 1 &&
      existingItem.quantity === 1
    ) {
      setCartItems([]);
      clearPromo();
      return;
    }

    setCartItems(currentItems =>
      currentItems
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // Remove product
  const removeCartItem = (id: string) => {
    const remainingItems = cartItems.filter(
      item => item.id !== id
    );

    setCartItems(remainingItems);

    if (remainingItems.length === 0) {
      clearPromo();
    }
  };

  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <SettingsProvider>
      <View style={styles.container}>

        {/* Onboarding */}
        {currentScreen === 'onboarding' && (
          <Onboarding
            onGetStarted={() => setCurrentScreen('home')}
          />
        )}

        {/* Home */}
        {currentScreen === 'home' && (
          <Home
            onSelectCoffee={() => setCurrentScreen('detail')}
            onAddToCart={addToCart}
            cartCount={cartCount}
            onCart={() => setCurrentScreen('cart')}
            onLogin={() => setCurrentScreen('login')}
            onSearch={() => setCurrentScreen('search')}
            onFavorites={() => setCurrentScreen('favorites')}
            onCurrency={() => setCurrentScreen('currency')}
            onProfile={() => setCurrentScreen('profile')}
            onOrderHistory={() => setCurrentScreen('orderHistory')}
            onNotifications={() => setCurrentScreen('notifications')}
            onSettings={() => setCurrentScreen('settings')}
            onSupport={() => setCurrentScreen('support')}
            onLoyalty={() => setCurrentScreen('loyalty')}
            onGiftCards={() => setCurrentScreen('giftCards')}
            onFeedback={() => setCurrentScreen('feedback')}
            onAdminPanel={() => setCurrentScreen('admin')}
            onDailyOffers={() => setCurrentScreen('offers')}
          />
        )}

        {/* Admin Panel */}
        {currentScreen === 'admin' && (
          <AdminPanel
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Daily Offers */}
        {currentScreen === 'offers' && (
          <DailyOffers
            onBack={() => setCurrentScreen('home')}
            onAddToCart={product => {
              addToCart(product);
              setCurrentScreen('cart');
            }}
          />
        )}

        {/* Cart */}
        {currentScreen === 'cart' && (
          <Cart
            items={cartItems}
            onBack={() => setCurrentScreen('home')}
            onIncrease={increaseCartItem}
            onDecrease={decreaseCartItem}
            onRemove={removeCartItem}
            onCheckout={() => {
              setAddressBackScreen('cart');
              setCurrentScreen('address');
            }}
            onPromoPress={() => setCurrentScreen('promo')}
            discountAmount={discountAmount}
            promoCode={promoCode}
          />
        )}

        {/* Promo Codes */}
        {currentScreen === 'promo' && (
          <PromoCode
            subtotalKzt={cartSubtotalKzt}
            onBack={() => setCurrentScreen('cart')}
            onApplyDiscount={(amount, code) => {
              setDiscountAmount(amount);
              setPromoCode(code);
              setCurrentScreen('cart');
            }}
          />
        )}

        {/* Coffee Details */}
        {currentScreen === 'detail' && (
          <DetailItem
            onBack={() => setCurrentScreen('home')}
            onAddToOrder={() => setCurrentScreen('customize')}
          />
        )}

        {/* Customize Coffee */}
        {currentScreen === 'customize' && (
          <CustomizeCoffee
            onBack={() => setCurrentScreen('detail')}
            onAddToCart={item => {
              addCustomizedToCart(item);
              setCurrentScreen('cart');
            }}
          />
        )}

        {/* Order */}
        {currentScreen === 'order' && (
          <Order
            onBack={() => setCurrentScreen('detail')}
            onCheckout={() => {
              setAddressBackScreen('order');
              setCurrentScreen('address');
            }}
          />
        )}

        {/* Delivery */}
        {currentScreen === 'delivery' && (
          <Delivery
            onBack={() => setCurrentScreen('order')}
            onHome={() => setCurrentScreen('home')}
          />
        )}

        {/* Login */}
        {currentScreen === 'login' && (
          <Login
            onBack={() => setCurrentScreen('home')}
            onLogin={() => setCurrentScreen('home')}
            onSignUp={() => setCurrentScreen('signup')}
            onForgot={() => setCurrentScreen('forgot')}
          />
        )}

        {/* Sign Up */}
        {currentScreen === 'signup' && (
          <SignUp
            onBack={() => setCurrentScreen('login')}
            onRegister={() => setCurrentScreen('login')}
          />
        )}

        {/* Forgot Password */}
        {currentScreen === 'forgot' && (
          <ForgotPassword
            onBack={() => setCurrentScreen('login')}
          />
        )}

        {/* Search */}
        {currentScreen === 'search' && (
          <Search
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Favorites */}
        {currentScreen === 'favorites' && (
          <Favorites
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Currency */}
        {currentScreen === 'currency' && (
          <Currency
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Profile */}
        {currentScreen === 'profile' && (
          <Profile
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Order History */}
        {currentScreen === 'orderHistory' && (
          <OrderHistory
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Notifications */}
        {currentScreen === 'notifications' && (
          <Notifications
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Settings */}
        {currentScreen === 'settings' && (
          <Settings
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Support */}
        {currentScreen === 'support' && (
          <Support
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Loyalty Rewards */}
        {currentScreen === 'loyalty' && (
          <LoyaltyRewards
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Gift Cards */}
        {currentScreen === 'giftCards' && (
          <GiftCards
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Feedback */}
        {currentScreen === 'feedback' && (
          <FeedbackReviews
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Address */}
        {currentScreen === 'address' && (
          <Address
            onBack={() => setCurrentScreen(addressBackScreen)}
            onContinue={() => setCurrentScreen('map')}
          />
        )}

        {/* Map */}
        {currentScreen === 'map' && (
          <MapPicker
            onBack={() => setCurrentScreen('address')}
            onConfirm={() => setCurrentScreen('payment')}
          />
        )}

        {/* Payment */}
        {currentScreen === 'payment' && (
          <Payment
            onBack={() => setCurrentScreen('map')}
            onContinue={() => setCurrentScreen('tracking')}
          />
        )}

        {/* Order Tracking */}
        {currentScreen === 'tracking' && (
          <OrderTracking
            onBack={() => setCurrentScreen('payment')}
            onFinish={() => setCurrentScreen('success')}
          />
        )}

        {/* Order Success */}
        {currentScreen === 'success' && (
          <OrderSuccess
            onHome={() => {
              setCartItems([]);
              clearPromo();
              setCurrentScreen('home');
            }}
            onTrackAgain={() => setCurrentScreen('tracking')}
          />
        )}

      </View>
    </SettingsProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
