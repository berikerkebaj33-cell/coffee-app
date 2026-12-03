
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import MapView, {
  Marker,
  Polyline,
} from 'react-native-maps';

import { useAppSettings } from '../context/SettingsContext';

type OrderTrackingProps = {
  onBack: () => void;
  onFinish: () => void;
};

const cafe = {
  latitude: 43.2389,
  longitude: 76.8897,
};

const courier = {
  latitude: 43.2420,
  longitude: 76.8970,
};

const customer = {
  latitude: 43.2460,
  longitude: 76.9050,
};

export default function OrderTracking({
  onBack,
  onFinish,
}: OrderTrackingProps) {
  const { language } = useAppSettings();

  const translations = {
    English: {
      back: '← Back',
      title: 'Track Your Order',
      subtitle: 'Your coffee is on its way!',
      cafe: 'Coffee Shop',
      courier: 'Your Courier',
      customer: 'Your Address',
      status: 'OUT FOR DELIVERY',
      heading: 'Your order is on the way!',
      description:
        'The courier has picked up your coffee and is heading to your address.',
      courierTitle: 'Your Courier',
      courierSubtitle: 'Delivering your coffee',
      time: '15–20 min',
      button: 'Complete Demo Order',
    },
    Русский: {
      back: '← Назад',
      title: 'Отслеживание заказа',
      subtitle: 'Ваш кофе уже в пути!',
      cafe: 'Кофейня',
      courier: 'Ваш курьер',
      customer: 'Ваш адрес',
      status: 'ЗАКАЗ В ПУТИ',
      heading: 'Ваш заказ уже в пути!',
      description:
        'Курьер забрал ваш кофе и направляется по вашему адресу.',
      courierTitle: 'Ваш курьер',
      courierSubtitle: 'Доставляет ваш кофе',
      time: '15–20 мин',
      button: 'Завершить демо-заказ',
    },
    Қазақша: {
      back: '← Артқа',
      title: 'Тапсырысты бақылау',
      subtitle: 'Кофеңіз жолда!',
      cafe: 'Кофехана',
      courier: 'Сіздің курьеріңіз',
      customer: 'Сіздің мекенжайыңыз',
      status: 'ЖЕТКІЗУ ЖОЛЫНДА',
      heading: 'Тапсырысыңыз жолда!',
      description:
        'Курьер кофеңізді алып, сіздің мекенжайыңызға қарай келе жатыр.',
      courierTitle: 'Сіздің курьеріңіз',
      courierSubtitle: 'Кофеңізді жеткізіп жатыр',
      time: '15–20 мин',
      button: 'Демо тапсырысты аяқтау',
    },
  };

  const t = translations[language];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>{t.back}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 43.2420,
          longitude: 76.8970,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        }}
      >
        <Marker coordinate={cafe} title={t.cafe}>
          <Text style={styles.mapEmoji}>☕</Text>
        </Marker>

        <Marker coordinate={courier} title={t.courier}>
          <Text style={styles.mapEmoji}>🛵</Text>
        </Marker>

        <Marker coordinate={customer} title={t.customer}>
          <Text style={styles.mapEmoji}>📍</Text>
        </Marker>

        <Polyline
          coordinates={[cafe, courier, customer]}
          strokeColor="#6F4E37"
          strokeWidth={5}
        />
      </MapView>

      <View style={styles.bottom}>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.status}>{t.status}</Text>
        </View>

        <Text style={styles.heading}>{t.heading}</Text>

        <Text style={styles.description}>
          {t.description}
        </Text>

        <View style={styles.info}>
          <Text style={styles.infoIcon}>🛵</Text>

          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>
              {t.courierTitle}
            </Text>
            <Text style={styles.infoSubtitle}>
              {t.courierSubtitle}
            </Text>
          </View>

          <Text style={styles.time}>{t.time}</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={onFinish}
        >
          <Text style={styles.buttonText}>
            {t.button}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 22,
    paddingBottom: 15,
  },
  back: {
    color: '#6F4E37',
    fontSize: 17,
    marginBottom: 15,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 6,
  },
  map: {
    flex: 1,
  },
  mapEmoji: {
    fontSize: 27,
  },
  bottom: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#27AE60',
    marginRight: 8,
  },
  status: {
    color: '#27AE60',
    fontSize: 13,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  description: {
    color: '#888',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F5F0',
    padding: 14,
    borderRadius: 14,
    marginTop: 20,
  },
  infoIcon: {
    fontSize: 30,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  time: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  button: {
    backgroundColor: '#6F4E37',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
