
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';

import { useAppSettings } from '../context/SettingsContext';

type MapPickerProps = {
  onBack: () => void;
  onConfirm: (location: {
    latitude: number;
    longitude: number;
  }) => void;
};

export default function MapPicker({
  onBack,
  onConfirm,
}: MapPickerProps) {
  const { language } = useAppSettings();

  const [region, setRegion] = useState<Region>({
    latitude: 43.2389,
    longitude: 76.8897,
    latitudeDelta: 0.025,
    longitudeDelta: 0.025,
  });

  const [marker, setMarker] = useState({
    latitude: 43.2389,
    longitude: 76.8897,
  });

  const translations = {
    English: {
      back: '← Back',
      title: 'Choose Location',
      subtitle: 'Tap on the map to select your address',
      markerTitle: 'Delivery Location',
      markerDescription: 'Your selected address',
      selected: '📍 Selected Location',
      latitude: 'Latitude',
      longitude: 'Longitude',
      confirm: 'Confirm Location',
    },
    Русский: {
      back: '← Назад',
      title: 'Выберите местоположение',
      subtitle: 'Нажмите на карту, чтобы выбрать адрес',
      markerTitle: 'Место доставки',
      markerDescription: 'Выбранный вами адрес',
      selected: '📍 Выбранное местоположение',
      latitude: 'Широта',
      longitude: 'Долгота',
      confirm: 'Подтвердить местоположение',
    },
    Қазақша: {
      back: '← Артқа',
      title: 'Орналасқан жерді таңдаңыз',
      subtitle: 'Мекенжайды таңдау үшін картаны басыңыз',
      markerTitle: 'Жеткізу орны',
      markerDescription: 'Сіз таңдаған мекенжай',
      selected: '📍 Таңдалған орын',
      latitude: 'Ендік',
      longitude: 'Бойлық',
      confirm: 'Орынды растау',
    },
  };

  const t = translations[language];

  const handleMapPress = (event: any) => {
    const coordinate = event.nativeEvent.coordinate;
    setMarker(coordinate);
  };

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
        initialRegion={region}
        onRegionChangeComplete={setRegion}
        onPress={handleMapPress}
      >
        <Marker
          coordinate={marker}
          title={t.markerTitle}
          description={t.markerDescription}
          pinColor="red"
        />
      </MapView>

      <View style={styles.bottom}>
        <Text style={styles.locationTitle}>
          {t.selected}
        </Text>

        <Text style={styles.coordinates}>
          {t.latitude}: {marker.latitude.toFixed(5)}
        </Text>

        <Text style={styles.coordinates}>
          {t.longitude}: {marker.longitude.toFixed(5)}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => onConfirm(marker)}
        >
          <Text style={styles.buttonText}>
            {t.confirm}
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
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 15,
  },
  back: {
    color: '#6F4E37',
    fontSize: 17,
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
    marginTop: 7,
  },
  map: {
    flex: 1,
  },
  bottom: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  locationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
    marginBottom: 12,
  },
  coordinates: {
    color: '#777',
    fontSize: 13,
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#6F4E37',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
