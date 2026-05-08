import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useAuth } from '../store/AuthContext';

const AuthScreen = () => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true); // To toggle between Login and Sign Up

  const handleAuth = () => {
    if (isLogin) {
      // Validação simples para teste
      if (email === 'admin@teste.com' && password === '123456') {
        signIn();
      } else {
        Alert.alert('Erro de Acesso', 'E-mail ou senha incorretos. Use admin@teste.com / 123456');
      }
    } else {
      // Para o modo de cadastro, vamos apenas simular sucesso por enquanto
      signIn();
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setEmail(''); // Clear fields on mode change
    setPassword('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.outerContainer}
    >
      <View style={styles.container}>
        <Text style={styles.title}>{isLogin ? 'Bem-vindo de Volta!' : 'Crie sua Conta'}</Text>
        <Text style={styles.subtitle}>{isLogin ? 'Faça login para continuar' : 'Junte-se à nossa comunidade'}</Text>

        <TextInput
          style={styles.input}
          placeholder="Email ou Nome de Usuário"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.button} onPress={handleAuth}>
          <Text style={styles.buttonText}>{isLogin ? 'Entrar' : 'Registrar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleAuthMode} style={styles.toggleButton}>
          <Text style={styles.toggleButtonText}>
            {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#4682b4', // SteelBlue
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  toggleButton: {
    marginTop: 20,
    padding: 10,
  },
  toggleButtonText: {
    color: '#4682b4',
    fontSize: 16,
  },
});

export default AuthScreen;
