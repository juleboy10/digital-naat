// CreateTontineScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function CreateTontineScreen({ navigation, route }) {
  const [tontineName, setTontineName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('');
  const [participants, setParticipants] = useState('');

  useEffect(() => {
    // Si on arrive ici sans vérification, on ne fait rien
    if (!route?.params?.verified) {
      // Supprimez ou commentez la ligne suivante pour éviter la navigation
      // navigation.navigate('IdentityVerification', { nextScreen: 'CreateTontine' });
    }
  }, []);

  const createTontine = () => {
    if (!tontineName || !amount || !frequency || !participants) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    navigation.navigate('TontineSuccess');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <Image source={require('../assets/create-tontine.png')} style={styles.logo} resizeMode="contain" />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Icon name="edit" size={20} color="#016559" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Nom de la tontine"
              value={tontineName}
              onChangeText={setTontineName}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Icon name="dollar-sign" size={20} color="#016559" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Montant d'un main"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Icon name="users" size={20} color="#016559" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Nombre de participants"
              value={participants}
              onChangeText={setParticipants}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Icon name="clock" size={20} color="#016559" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Fréquence (ex: Mensuel)"
              value={frequency}
              onChangeText={setFrequency}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.createButton} onPress={createTontine}>
          <Text style={styles.createButtonText}>Créer la tontine</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20 },
  backButton: { marginTop: 20, marginBottom: 10, alignSelf: 'flex-start' },
  logoContainer: { alignItems: 'center', marginVertical: 30 },
  logo: { width: 130, height: 130 },
  inputContainer: { marginBottom: 20 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#016559',
    borderRadius: 30,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 12, fontSize: 14 },
  createButton: {
    backgroundColor: '#016559',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  createButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
