
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useAppSettings } from '../context/SettingsContext';

type Props = {
  onLogin: () => void;
  onSignUp: () => void;
  onForgot: () => void;
  onBack: () => void;
};

const translations = {
  English: {
    back: '← Back',
    welcome: 'Welcome Back!',
    subtitle: 'Login to your account',
    email: 'Email address',
    password: 'Password',
    forgot: 'Forgot Password?',
    login: 'Login',
    signup: "Don't have an account? Sign Up",
  },
  Русский: {
    back: '← Назад',
    welcome: 'С возвращением!',
    subtitle: 'Войдите в свой аккаунт',
    email: 'Электронная почта',
    password: 'Пароль',
    forgot: 'Забыли пароль?',
    login: 'Войти',
    signup: 'Нет аккаунта? Зарегистрироваться',
  },
  Қазақша: {
    back: '← Артқа',
    welcome: 'Қош келдіңіз!',
    subtitle: 'Аккаунтыңызға кіріңіз',
    email: 'Электрондық пошта',
    password: 'Құпия сөз',
    forgot: 'Құпия сөзді ұмыттыңыз ба?',
    login: 'Кіру',
    signup: 'Аккаунтыңыз жоқ па? Тіркелу',
  },
};

export default function Login({
  onLogin,
  onSignUp,
  onForgot,
  onBack,
}: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { language } = useAppSettings();
  const t = translations[language];

  return (
    <View style={s.container}>
      <TouchableOpacity style={s.backButton} onPress={onBack}>
        <Text style={s.backText}>{t.back}</Text>
      </TouchableOpacity>

      <Text style={s.logo}>☕ Coffee House</Text>

      <Text style={s.title}>{t.welcome}</Text>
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

      <TextInput
        style={s.input}
        placeholder={t.password}
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity onPress={onForgot}>
        <Text style={s.forgot}>{t.forgot}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={s.button} onPress={onLogin}>
        <Text style={s.buttonText}>{t.login}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onSignUp}>
        <Text style={s.link}>{t.signup}</Text>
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
  backButton: {
    position: 'absolute',
    top: 55,
    left: 25,
    paddingVertical: 10,
  },
  backText: {
    color: '#8B5E3C',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logo: {
    fontSize: 25,
    color: '#593820',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 45,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352317',
  },
  sub: {
    color: '#999',
    marginTop: 8,
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#F0E3D5',
    padding: 17,
    borderRadius: 13,
    marginBottom: 15,
    color: '#352317',
  },
  forgot: {
    textAlign: 'right',
    color: '#8B5E3C',
    marginBottom: 25,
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
    fontSize: 16,
  },
  link: {
    textAlign: 'center',
    color: '#8B5E3C',
    marginTop: 25,
  },
});
