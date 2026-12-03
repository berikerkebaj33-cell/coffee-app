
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
  onBack: () => void;
  onRegister: () => void;
};

const translations = {
  English: {
    back: '← Back',
    title: 'Create Account',
    subtitle: 'Join Coffee House today!',
    name: 'Full name',
    email: 'Email address',
    password: 'Password',
    register: 'Create Account',
  },
  Русский: {
    back: '← Назад',
    title: 'Создать аккаунт',
    subtitle: 'Присоединяйтесь к Coffee House!',
    name: 'Полное имя',
    email: 'Электронная почта',
    password: 'Пароль',
    register: 'Создать аккаунт',
  },
  Қазақша: {
    back: '← Артқа',
    title: 'Аккаунт құру',
    subtitle: 'Coffee House-қа бүгін қосылыңыз!',
    name: 'Толық аты-жөніңіз',
    email: 'Электрондық пошта',
    password: 'Құпия сөз',
    register: 'Аккаунт құру',
  },
};

export default function SignUp({ onBack, onRegister }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { language } = useAppSettings();
  const t = translations[language];

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={s.back}>{t.back}</Text>
      </TouchableOpacity>

      <Text style={s.title}>{t.title}</Text>
      <Text style={s.sub}>{t.subtitle}</Text>

      <TextInput
        style={s.input}
        placeholder={t.name}
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
      />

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

      <TouchableOpacity style={s.button} onPress={onRegister}>
        <Text style={s.buttonText}>{t.register}</Text>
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
    fontSize: 16,
    marginBottom: 35,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352317',
  },
  sub: {
    color: '#999',
    marginVertical: 15,
  },
  input: {
    backgroundColor: '#F0E3D5',
    padding: 17,
    borderRadius: 13,
    marginBottom: 15,
    color: '#352317',
  },
  button: {
    backgroundColor: '#593820',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
