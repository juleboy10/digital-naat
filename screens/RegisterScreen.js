import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function RegisterScreen({ navigation }) {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    if (password !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return;
    }

    if (!lastName || !firstName || !phone || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    // Simuler l'inscription sans API
    Alert.alert('Succès', 'Inscription réussie');
    navigation.navigate('Login'); // ou 'Dashboard'
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.form}>
        <InputField icon="user" placeholder="Nom" value={lastName} onChange={setLastName} />
        <InputField icon="user" placeholder="Prénom" value={firstName} onChange={setFirstName} />
        <InputField icon="phone" placeholder="Téléphone" value={phone} onChange={setPhone} keyboardType="phone-pad" />
        <InputField icon="lock" placeholder="Mot de passe" value={password} onChange={setPassword} secure />
        <InputField icon="lock" placeholder="Confirmer le mot de passe" value={confirmPassword} onChange={setConfirmPassword} secure />

        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Créer un Compte</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.backToLogin}>Retour à la connexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const InputField = ({ icon, placeholder, value, onChange, keyboardType = 'default', secure = false }) => (
  <View style={styles.inputContainer}>
    <Icon name={icon} size={20} color="#999" style={styles.icon} />
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={onChange}
      keyboardType={keyboardType}
      secureTextEntry={secure}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#016559',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 40,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
  registerButton: {
    backgroundColor: '#a6ce39',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backToLogin: {
    color: '#fff',
    fontSize: 14,
    marginTop: 20,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});
