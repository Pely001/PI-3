// src/components/Card.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

interface LocationCardProps {
  name: string;
  imageUrl?: string; // Optional image URL
  rating?: number;
  cuisine?: string;
  onPress: () => void; // Callback when the card is pressed
}

const LocationCard: React.FC<LocationCardProps> = ({ name, imageUrl, rating, cuisine, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.image} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>No Image</Text>
        </View>
      )}
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        {rating !== undefined && <Text style={styles.rating}>⭐ {rating.toFixed(1)}</Text>}
        {cuisine && <Text style={styles.cuisine}>{cuisine}</Text>}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // for Android shadow
    width: 300, // Fixed width for cards, will be responsive later if needed
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#888',
    fontSize: 14,
  },
  infoContainer: {
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  rating: {
    fontSize: 14,
    color: '#f5a623', // Star color
    marginBottom: 3,
  },
  cuisine: {
    fontSize: 14,
    color: '#666',
  },
});

export default LocationCard;
