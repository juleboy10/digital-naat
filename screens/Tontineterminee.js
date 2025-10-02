import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function Tontineterminee({ route, navigation }) {
  const { tontine } = route.params;

  return (
    <View style={styles.container}>
      {/* Avatar + Statut */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>T</Text>
        </View>
        <View style={styles.status}>
          <Feather name="x" size={14} color="#C30000" />
          <Text style={styles.statusText}>Terminé</Text>
        </View>
      </View>

      {/* Infos Tontine */}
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

      {/* Message d'information */}
      <View style={styles.warningCard}>
        <Feather name="alert-triangle" size={32} color="#C30000" style={{ marginBottom: 10 }} />
        <Text style={styles.warningTitle}>Tontine terminée</Text>
        <Text style={styles.warningText}>Cette tontine est terminée et n'est plus active.</Text>

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Retourner à la liste</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fefc', padding: 20 },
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
    backgroundColor: '#FFE5E5',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  statusText: {
    color: '#C30000',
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
  warningCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    elevation: 2,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  warningText: {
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
