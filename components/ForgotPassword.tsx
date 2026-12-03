
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Props = {
  onBack: () => void;
};

const translations = {
  English: {
    back: '← Back to Login',
    title: 'Forgot Password?',
    subtitle:
      'Enter your email address. We will help you reset your password.',
    email: 'Email address',
    send: 'Send Reset Link',
    alertTitle: 'Password Reset',
    alertMessage: 'Password reset request submitted.',
    errorTitle: 'Error',
    errorMessage: 'Please enter your email address.',
  },
  Русский: {
    back: '← Вернуться ко входу',
    title: 'Забыли пароль?',
    subtitle:
      'Введите адрес электронной почты. Мы поможем восстановить пароль.',
    email: 'Электронная почта',
    send: 'Отправить ссылку',
    alertTitle: 'Сброс пароля',
    alertMessage: 'Запрос на сброс пароля отправлен.',
    errorTitle: 'Ошибка',
    errorMessage: 'Введите адрес электронной почты.',
  },
  Қазақша: {
    back: '← Кіру бетіне оралу',
    title: 'Құпия сөзді ұмыттыңыз ба?',
    subtitle:
      'Электрондық поштаңызды енгізіңіз. Біз құпия сөзді қалпына келтіруге көмектесеміз.',
    email: 'Электрондық пошта',
    send: 'Сілтемені жіберу',
    alertTitle: 'Құпия сөзді қалпына келтіру',
    alertMessage: 'Құпия сөзді қалпына келтіру сұранысы жіберілді.',
    errorTitle: 'Қате',
    errorMessage: 'Электрондық поштаңызды енгізіңіз.',
  },
};

export default function ForgotPassword({ onBack }: Props) {
  const [email, setEmail] = useState('');

  const { language } = useAppSettings();
  const t = translations[language];

  const handleReset = () => {
    if (!email.trim()) {
      Alert.alert(t.errorTitle, t.errorMessage);
      return;
    }

    Alert.alert(t.alertTitle, t.alertMessage);
  };

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={s.back}>{t.back}</Text>
      </TouchableOpacity>

      <Text style={s.icon}>🔐</Text>

      <Text style={s.title}>{t.title}</Text>

      <Text style={s.sub}>{t.subtitle}</Text>

      <TextInput
        style={s.input}
        placeholder={t.email}
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={s.button}
        onPress={handleReset}
      >
        <Text style={s.buttonText}>{t.send}</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
    justifyContent: 'center',
    padding: 25,
  },
  back: {
    color: '#8B5E3C',
    marginBottom: 45,
  },
  icon: {
    fontSize: 55,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#352317',
  },
  sub: {
    color: '#999',
    lineHeight: 22,
    marginVertical: 20,
  },
  input: {
    backgroundColor: '#F0E3D5',
    padding: 17,
    borderRadius: 13,
    marginBottom: 20,
    color: '#352317',
  },
  button: {
    backgroundColor: '#593820',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
