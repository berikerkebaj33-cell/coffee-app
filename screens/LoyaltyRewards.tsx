
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';

type Props = {
  onBack: () => void;
};

export default function LoyaltyRewards({ onBack }: Props) {
  const [points, setPoints] = useState(250);
  const [used, setUsed] = useState(false);

  const redeem = () => {
    if (points >= 100 && !used) {
      setPoints(points - 100);
      setUsed(true);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>← Back to Home</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Loyalty Rewards</Text>
      <Text style={styles.subtitle}>Collect points with every coffee!</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Points</Text>
        <Text style={styles.points}>⭐ {points}</Text>
        <Text style={styles.white}>100 points = 1 reward</Text>
      </View>

      <Text style={styles.heading}>How to earn points</Text>

      <View style={styles.item}>
        <Text style={styles.itemTitle}>☕ Buy a coffee</Text>
        <Text style={styles.description}>Earn 10 points for every order</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.itemTitle}>🎁 Special bonus</Text>
        <Text style={styles.description}>Get extra points on special days</Text>
      </View>

      <Text style={styles.heading}>Your reward</Text>

      <View style={styles.item}>
        <Text style={styles.itemTitle}>Free Coffee</Text>
        <Text style={styles.description}>Spend 100 points to get a reward</Text>

        <TouchableOpacity
          style={[styles.button, (points < 100 || used) && styles.disabled]}
          onPress={redeem}
          disabled={points < 100 || used}
        >
          <Text style={styles.buttonText}>
            {used ? 'Reward Redeemed' : 'Redeem 100 Points'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F2', padding: 20 },
  back: { color: '#8B5E3C', fontSize: 16, marginTop: 35 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#593820', marginTop: 25 },
  subtitle: { color: '#92745E', marginTop: 8 },
  card: { backgroundColor: '#593820', padding: 25, borderRadius: 20, marginTop: 25, alignItems: 'center' },
  cardTitle: { color: '#FFF', fontSize: 18 },
  points: { color: '#F4C27A', fontSize: 40, fontWeight: 'bold', marginVertical: 12 },
  white: { color: '#FFF' },
  heading: { fontSize: 21, fontWeight: 'bold', color: '#593820', marginTop: 30, marginBottom: 15 },
  item: { backgroundColor: '#FFF', padding: 18, borderRadius: 15, marginBottom: 12 },
  itemTitle: { color: '#593820', fontSize: 18, fontWeight: 'bold' },
  description: { color: '#92745E', marginTop: 8 },
  button: { backgroundColor: '#D6A36A', padding: 14, borderRadius: 12, marginTop: 18, alignItems: 'center' },
  disabled: { opacity: 0.5 },
  buttonText: { color: '#FFF', fontWeight: 'bold' },
});
