
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  TextInput, ScrollView,
} from 'react-native';

type Props = {
  onBack: () => void;
};

export default function FeedbackReviews({ onBack }: Props) {
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submitReview = () => {
    if (review.trim().length === 0) return;
    setSubmitted(true);
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>← Back to Home</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Feedback & Reviews</Text>
      <Text style={styles.subtitle}>
        Tell us about your coffee experience!
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Rate your experience</Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => {
                setRating(star);
                setSubmitted(false);
              }}
            >
              <Text style={styles.star}>
                {star <= rating ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.ratingText}>{rating} out of 5 stars</Text>

        <Text style={styles.heading}>Write your review</Text>

        <TextInput
          style={styles.input}
          placeholder="Share your experience..."
          placeholderTextColor="#A58C79"
          multiline
          value={review}
          onChangeText={(text) => {
            setReview(text);
            setSubmitted(false);
          }}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={submitReview}
          disabled={review.trim().length === 0}
        >
          <Text style={styles.buttonText}>Submit Review</Text>
        </TouchableOpacity>

        {submitted && (
          <Text style={styles.success}>
            Thank you for your feedback! ⭐
          </Text>
        )}
      </View>

      <View style={styles.example}>
        <Text style={styles.heading}>Customer Reviews</Text>
        <Text style={styles.reviewText}>⭐⭐⭐⭐⭐</Text>
        <Text style={styles.comment}>
          Amazing coffee and friendly service!
        </Text>
        <Text style={styles.author}>— Coffee Lover</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F2', padding: 20 },
  back: { color: '#8B5E3C', fontSize: 16, marginTop: 35 },
  title: { fontSize: 27, fontWeight: 'bold', color: '#593820', marginTop: 25 },
  subtitle: { color: '#92745E', marginTop: 8, marginBottom: 20 },
  card: { backgroundColor: '#FFF', padding: 20, borderRadius: 18 },
  heading: { fontSize: 19, fontWeight: 'bold', color: '#593820', marginBottom: 15 },
  stars: { flexDirection: 'row', justifyContent: 'center', marginVertical: 10 },
  star: { fontSize: 38, color: '#E5A33D', marginHorizontal: 5 },
  ratingText: { color: '#92745E', textAlign: 'center', marginBottom: 25 },
  input: { backgroundColor: '#FFF9F2', borderRadius: 12, padding: 15, height: 120, textAlignVertical: 'top', color: '#593820' },
  button: { backgroundColor: '#593820', padding: 15, borderRadius: 12, marginTop: 18, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: 'bold' },
  success: { color: 'green', textAlign: 'center', marginTop: 15 },
  example: { backgroundColor: '#FFF', padding: 20, borderRadius: 18, marginTop: 20, marginBottom: 30 },
  reviewText: { fontSize: 20, marginBottom: 8 },
  comment: { color: '#593820', fontSize: 15 },
  author: { color: '#92745E', marginTop: 10 },
});
