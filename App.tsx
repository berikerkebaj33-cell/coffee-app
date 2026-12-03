
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

// Main screens
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import DetailItem from './components/DetailItem';
import Order from './components/Order';
import Delivery from './components/Delivery';

// Login screens
import Login from './components/Login';
import SignUp from './components/SignUp';
import ForgotPassword from './components/ForgotPassword';
import Search from './components/Search';
import Favorites from './components/Favorites';

// Delivery screens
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
  | 'order'
  | 'delivery'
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

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>('onboarding');

  return (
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
        />
      )}

      {/* Coffee and Order */}
      {currentScreen === 'detail' && (
        <DetailItem
          onBack={() => setCurrentScreen('home')}
          onAddToOrder={() => setCurrentScreen('order')}
        />
      )}

      {currentScreen === 'order' && (
        <Order
          onBack={() => setCurrentScreen('detail')}
          onCheckout={() => setCurrentScreen('address')}
        />
      )}

      {currentScreen === 'delivery' && (
        <Delivery
          onBack={() => setCurrentScreen('order')}
          onHome={() => setCurrentScreen('home')}
        />
      )}

      {/* Login */}
      {currentScreen === 'login' && (
        <Login
          onLogin={() => setCurrentScreen('home')}
          onSignUp={() => setCurrentScreen('signup')}
          onForgot={() => setCurrentScreen('forgot')}
        />
      )}

      {currentScreen === 'signup' && (
        <SignUp
          onBack={() => setCurrentScreen('login')}
          onRegister={() => setCurrentScreen('login')}
        />
      )}

      {currentScreen === 'forgot' && (
        <ForgotPassword
          onBack={() => setCurrentScreen('login')}
        />
      )}

      {/* Search and Favorites */}
      {currentScreen === 'search' && (
        <Search onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'favorites' && (
        <Favorites onBack={() => setCurrentScreen('home')} />
      )}

      {/* Currency */}
      {currentScreen === 'currency' && (
        <Currency onBack={() => setCurrentScreen('home')} />
      )}

      {/* Nurasyl's screens */}
      {currentScreen === 'profile' && (
        <Profile onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'orderHistory' && (
        <OrderHistory onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'notifications' && (
        <Notifications onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'settings' && (
        <Settings onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'support' && (
        <Support onBack={() => setCurrentScreen('home')} />
      )}

      {/* Nurbek's screens */}
      {currentScreen === 'loyalty' && (
        <LoyaltyRewards onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'giftCards' && (
        <GiftCards onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'feedback' && (
        <FeedbackReviews onBack={() => setCurrentScreen('home')} />
      )}

      {/* Address and Delivery */}
      {currentScreen === 'address' && (
        <Address
          onBack={() => setCurrentScreen('order')}
          onContinue={() => setCurrentScreen('map')}
        />
      )}

      {currentScreen === 'map' && (
        <MapPicker
          onBack={() => setCurrentScreen('address')}
          onConfirm={() => setCurrentScreen('payment')}
        />
      )}

      {currentScreen === 'payment' && (
        <Payment
          onBack={() => setCurrentScreen('map')}
          onContinue={() => setCurrentScreen('tracking')}
        />
      )}

      {currentScreen === 'tracking' && (
        <OrderTracking
          onBack={() => setCurrentScreen('payment')}
          onFinish={() => setCurrentScreen('success')}
        />
      )}

      {currentScreen === 'success' && (
        <OrderSuccess
          onHome={() => setCurrentScreen('home')}
          onTrackAgain={() => setCurrentScreen('tracking')}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
