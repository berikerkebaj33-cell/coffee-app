
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type AddressProps = {
  onBack: () => void;
  onContinue: (address: string) => void;
};

export default function Address({
  onBack,
  onContinue,
}: AddressProps) {
  const { language } = useAppSettings();

  const [city, setCity] = useState('Almaty');
  const [street, setStreet] = useState('');
  const [building, setBuilding] = useState('');
  const [apartment, setApartment] = useState('');
  const [comment, setComment] = useState('');

  const translations = {
    English: {
      back: '← Back',
      title: 'Delivery Address',
      subtitle: 'Where should we deliver your coffee?',
      mapTitle: 'Almaty, Kazakhstan',
      mapText: 'Choose your location on the map',
      city: 'City',
      cityPlaceholder: 'Enter your city',
      street: 'Street Name',
      streetPlaceholder: 'Example: Abay Avenue',
      building: 'Building',
      buildingPlaceholder: 'House number',
      apartment: 'Apartment',
      apartmentPlaceholder: 'Optional',
      instructions: 'Delivery Instructions',
      instructionsPlaceholder: 'Floor, entrance, door code...',
      button: 'Continue to Map →',
      errorTitle: 'Error',
      error: 'Please enter your street and building number',
      apt: 'Apt',
    },
    Русский: {
      back: '← Назад',
      title: 'Адрес доставки',
      subtitle: 'Куда доставить ваш кофе?',
      mapTitle: 'Алматы, Казахстан',
      mapText: 'Выберите местоположение на карте',
      city: 'Город',
      cityPlaceholder: 'Введите город',
      street: 'Улица',
      streetPlaceholder: 'Например: проспект Абая',
      building: 'Дом',
      buildingPlaceholder: 'Номер дома',
      apartment: 'Квартира',
      apartmentPlaceholder: 'Необязательно',
      instructions: 'Инструкции для доставки',
      instructionsPlaceholder: 'Этаж, подъезд, код двери...',
      button: 'Продолжить к карте →',
      errorTitle: 'Ошибка',
      error: 'Введите название улицы и номер дома',
      apt: 'Кв.',
    },
    Қазақша: {
      back: '← Артқа',
      title: 'Жеткізу мекенжайы',
      subtitle: 'Кофені қай мекенжайға жеткіземіз?',
      mapTitle: 'Алматы, Қазақстан',
      mapText: 'Картадан орналасқан жеріңізді таңдаңыз',
      city: 'Қала',
      cityPlaceholder: 'Қалаңызды енгізіңіз',
      street: 'Көше атауы',
      streetPlaceholder: 'Мысалы: Абай даңғылы',
      building: 'Үй',
      buildingPlaceholder: 'Үй нөмірі',
      apartment: 'Пәтер',
      apartmentPlaceholder: 'Міндетті емес',
      instructions: 'Жеткізуге арналған нұсқаулық',
      instructionsPlaceholder: 'Қабат, кіреберіс, есік коды...',
      button: 'Картаға өту →',
      errorTitle: 'Қате',
      error: 'Көше атауы мен үй нөмірін енгізіңіз',
      apt: 'Пәтер',
    },
  };

  const t = translations[language];

  const handleContinue = () => {
    if (!street.trim() || !building.trim()) {
      Alert.alert(t.errorTitle, t.error);
      return;
    }

    const fullAddress =
      `${city}, ${street}, ${building}` +
      (apartment.trim() ? `, ${t.apt} ${apartment}` : '') +
      (comment.trim() ? `, ${comment}` : '');

    onContinue(fullAddress);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>{t.back}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{t.title}</Text>
      <Text style={styles.subtitle}>{t.subtitle}</Text>

      <View style={styles.mapBox}>
        <Text style={styles.mapIcon}>📍</Text>
        <Text style={styles.mapTitle}>{t.mapTitle}</Text>
        <Text style={styles.mapText}>{t.mapText}</Text>
      </View>

      <Text style={styles.label}>{t.city}</Text>
      <TextInput
        style={styles.input}
        value={city}
        onChangeText={setCity}
        placeholder={t.cityPlaceholder}
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>{t.street}</Text>
      <TextInput
        style={styles.input}
        value={street}
        onChangeText={setStreet}
        placeholder={t.streetPlaceholder}
        placeholderTextColor="#999"
      />

      <View style={styles.row}>
        <View style={styles.half}>
          <Text style={styles.label}>{t.building}</Text>
          <TextInput
            style={styles.input}
            value={building}
            onChangeText={setBuilding}
            placeholder={t.buildingPlaceholder}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.half}>
          <Text style={styles.label}>{t.apartment}</Text>
          <TextInput
            style={styles.input}
            value={apartment}
            onChangeText={setApartment}
            placeholder={t.apartmentPlaceholder}
            placeholderTextColor="#999"
          />
        </View>
      </View>

      <Text style={styles.label}>{t.instructions}</Text>
      <TextInput
        style={[styles.input, styles.comment]}
        value={comment}
        onChangeText={setComment}
        placeholder={t.instructionsPlaceholder}
        placeholderTextColor="#999"
        multiline
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>{t.button}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
  },
  content: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },
  back: {
    fontSize: 17,
    color: '#6F4E37',
    marginBottom: 25,
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginTop: 8,
    marginBottom: 25,
  },
  mapBox: {
    height: 145,
    backgroundColor: '#E8DFD3',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  mapIcon: {
    fontSize: 35,
  },
  mapTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#3E2723',
    marginTop: 7,
  },
  mapText: {
    fontSize: 13,
    color: '#777',
    marginTop: 5,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3E2723',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E5DED5',
    color: '#3E2723',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
  comment: {
    height: 90,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#6F4E37',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
