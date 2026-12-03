
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';

type Props = {
  onBack: () => void;
};

const cards = [
  { amount: 2000, color: '#593820', name: 'Coffee Lover' },
  { amount: 5000, color: '#A66B43', name: 'Special Gift' },
  { amount: 10000, color: '#76513D', name: 'Premium Gift' },
];

export default function GiftCards({ onBack }: Props) {
  const [selected, setSelected] = useState(2000);
  const [message, setMessage] = useState('');

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>← Back to Home</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Gift Cards 🎁</Text>
      <Text style={styles.subtitle}>
        Give someone a little coffee happiness!
      </Text>

      {cards.map((card) => (
        <TouchableOpacity
          key={card.amount}
          style={[
            styles.giftCard,
            { backgroundColor: card.color },
            selected === card.amount && styles.selected,
          ]}
          onPress={() => {
            setSelected(card.amount);
            setMessage('');
          }}
        >
          <Text style={styles.brand}>COFFEE HOUSE</Text>
          <Text style={styles.giftName}>{card.name}</Text>
          <Text style={styles.amount}>
            ₸ {card.amount.toLocaleString('en-US')}
          </Text>
          <Text style={styles.tap}>Tap to select</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Selected Gift Card</Text>
        <Text style={styles.price}>
          ₸ {selected.toLocaleString('en-US')}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setMessage(
            `Gift card worth ₸${selected.toLocaleString('en-US')} selected!`
          )}
        >
          <Text style={styles.buttonText}>Select Gift Card</Text>
        </TouchableOpacity>

        {message !== '' && (
          <Text style={styles.message}>{message}</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F2', padding: 20 },
  back: { color: '#8B5E3C', fontSize: 16, marginTop: 35 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#593820', marginTop: 25 },
  subtitle: { color: '#92745E', marginTop: 8, marginBottom: 20 },
  giftCard: { padding: 22, borderRadius: 18, marginBottom: 15, minHeight: 150, justifyContent: 'space-between' },
  selected: { borderWidth: 3, borderColor: '#D6A36A' },
  brand: { color: '#F4D5AD', fontWeight: 'bold', letterSpacing: 2 },
  giftName: { color: '#FFF', fontSize: 19, fontWeight: 'bold' },
  amount: { color: '#FFF', fontSize: 27, fontWeight: 'bold' },
  tap: { color: '#F4D5AD', fontSize: 12 },
  summary: { backgroundColor: '#FFF', padding: 20, borderRadius: 16, marginTop: 10 },
  summaryTitle: { color: '#593820', fontSize: 18, fontWeight: 'bold' },
  price: { color: '#A66B43', fontSize: 28, fontWeight: 'bold', marginTop: 10 },
  button: { backgroundColor: '#593820', padding: 15, borderRadius: 12, marginTop: 15, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: 'bold' },
  message: { color: 'green', marginTop: 12, textAlign: 'center' },
});
