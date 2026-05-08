// src/screens/HomeScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // Import hook for navigation

// Import the reusable Card component
import LocationCard from '../components/Card';

// Mock data for featured locations
const featuredLocations = [
  {
    id: '1',
    name: 'Restaurante Sabor Divino',
    imageUrl: 'https://via.placeholder.com/300x150/FFDDC1/333?text=Sabor+Divino', // Placeholder image
    rating: 4.8,
    cuisine: 'Italiana',
  },
  {
    id: '2',
    name: 'Bar Cervejeiro Raiz',
    imageUrl: 'https://via.placeholder.com/300x150/C1FFD7/333?text=Cervejeiro+Raiz', // Placeholder image
    rating: 4.5,
    cuisine: 'Cervejaria Artesanal',
  },
  {
    id: '3',
    name: 'Mercado Bom Preço',
    imageUrl: 'https://via.placeholder.com/300x150/D1C1FF/333?text=Bom+Preço', // Placeholder image
    rating: 4.2,
    cuisine: 'Mercado',
  },
  {
    id: '4',
    name: 'Café Aconchego',
    imageUrl: 'https://via.placeholder.com/300x150/FFC1E0/333?text=Café+Aconchego', // Placeholder image
    rating: 4.9,
    cuisine: 'Cafeteria',
  },
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const [locations, setLocations] = useState(featuredLocations); // Using state for potential future data fetching

  const handleCardPress = (locationId: string, locationName: string) => {
    // Navigate to the DetailScreen, passing location ID and name as params
    // The 'Detail' name must match the name registered in AppNavigator's Stack.Navigator
    navigation.navigate('Detail', { locationId, locationName });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Descubra Lugares</Text>
        <Text style={styles.subtitle}>Restaurantes e Bares em Destaque</Text>
      </View>

      <FlatList
        data={locations}
        renderItem={({ item }) => (
          <LocationCard
            name={item.name}
            imageUrl={item.imageUrl}
            rating={item.rating}
            cuisine={item.cuisine}
            onPress={() => handleCardPress(item.id, item.name)}
          />
        )}
        keyExtractor={(item) => item.id}
        // horizontal={false} // Cards will stack vertically by default for FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff', // Light background for the screen
  },
  header: {
    padding: 20,
    backgroundColor: '#4682b4', // SteelBlue for header
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#e0f0ff',
    marginTop: 5,
  },
  listContent: {
    alignItems: 'center', // Center cards horizontally if they don't fill width
    paddingBottom: 20, // Add some padding at the bottom
  },
});

export default HomeScreen;
