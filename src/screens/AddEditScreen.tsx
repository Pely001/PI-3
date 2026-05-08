import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AddEditScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela Adicionar/Editar Local</Text>
      <Text>(Formulário para submissão de locais)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8ff', // GhostWhite
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default AddEditScreen;
