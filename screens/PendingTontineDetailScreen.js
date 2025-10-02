import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function PendingTontineDetailScreen({ route, navigation }) {
  const { tontine } = route.params || {};
  const [code, setCode] = useState('');

  const handleJoin = () => {
    if (!code.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le code fourni par l’administrateur.');
      return;
    }

    // Ici, tu peux ajouter une vérification réelle du code si nécessaire
    navigation.navigate('JoinDashboard', { tontine }); // Redirige vers le bon écran
  };

  if (!tontine) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>Aucune tontine sélectionnée.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Retour */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={{ width: 24 }} />
      </View>

      {/* Avatar + statut */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>T</Text>
        </View>
        <View style={styles.status}>
          <Feather name="clock" size={14} color="#B38100" />
          <Text style={styles.statusText}>{tontine.status}</Text>
        </View>
      </View>

      {/* Informations sur la tontine */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Feather name="user" size={16} color="#016559" />
          <Text style={styles.label}> Propriétaire </Text>
          <Text style={styles.value}>{tontine.creator}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="users" size={16} color="#016559" />
          <Text style={styles.label}> Membres </Text>
          <Text style={styles.value}>{tontine.members}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="link" size={16} color="#016559" />
          <Text style={styles.label}> Montant </Text>
          <Text style={styles.value}>{tontine.amount}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="calendar" size={16} color="#016559" />
          <Text style={styles.label}> Fréquence </Text>
          <Text style={styles.value}>{tontine.frequency}</Text>
        </View>
      </View>

      {/* Champ de code */}
      <Text style={styles.inputLabel}>Code tontine</Text>
      <TextInput
        style={styles.input}
        placeholder="ENTREZ LE CODE FOURNI PAR L’ADMIN"
        placeholderTextColor="#999"
        value={code}
        onChangeText={setCode}
      />

      {/* Bouton confirmer */}
      <TouchableOpacity style={styles.joinButton} onPress={handleJoin}>
        <Text style={styles.joinText}>Confirmer et rejoindre</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fefc', padding: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    backgroundColor: '#40a944',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  status: {
    flexDirection: 'row',
    backgroundColor: '#FFF6D9',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  statusText: {
    color: '#B38100',
    marginLeft: 6,
    fontSize: 13,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    marginBottom: 30,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'center',
  },
  label: {
    marginLeft: 8,
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  value: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginBottom: 20,
    fontSize: 15,
    letterSpacing: 2,
    color: '#000',
  },
  joinButton: {
    backgroundColor: '#016559',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  joinText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});