import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function StartedTontineScreen({ route, navigation }) {
  const { tontine } = route.params;

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Détails de la tontine */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Feather name="user" size={16} color="#016559" />
          <Text style={styles.label}>Propriétaire</Text>
          <Text style={styles.value}>{tontine.creator}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="users" size={16} color="#016559" />
          <Text style={styles.label}>Membres</Text>
          <Text style={styles.value}>{tontine.members}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="link" size={16} color="#016559" />
          <Text style={styles.label}>Montant</Text>
          <Text style={styles.value}>{tontine.amount}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="calendar" size={16} color="#016559" />
          <Text style={styles.label}>Fréquence</Text>
          <Text style={styles.value}>{tontine.frequency}</Text>
        </View>
      </View>

      {/* Message de restriction */}
      <View style={styles.lockCard}>
        <Feather name="lock" size={32} color="#016559" style={{ marginBottom: 10 }} />
        <Text style={styles.lockTitle}>Tontine déjà démarrée</Text>
        <Text style={styles.lockMessage}>
          Cette tontine a déjà commencé ses activités et n'accepte plus de nouveaux membres.
        </Text>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Retourner à la liste</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fefc', padding: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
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
  lockCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    elevation: 2,
  },
  lockTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  lockMessage: {
    textAlign: 'center',
    fontSize: 14,
    color: '#444',
    marginBottom: 20,
  },
  backButton: {
    borderWidth: 1.5,
    borderColor: '#016559',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 25,
  },
  backText: {
    color: '#016559',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
