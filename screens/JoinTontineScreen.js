// JoinTontineScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

const JoinTontineScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!route?.params?.verified) {
      // Supprimez ou commentez la ligne suivante pour éviter la navigation
      // navigation.replace('IdentityVerification', { nextScreen: 'JoinTontine' });
    }
  }, []);

  const tontines = [
    { id: 1, name: 'Tontine Familiale', creator: 'Amadou Diallo', members: 12, amount: '10.000 FCFA', frequency: 'Mensuel', status: 'Démarré' },
    { id: 2, name: 'Tontine Quartier Médina', creator: 'Fatou Sow', members: 8, amount: '5000 FCFA', frequency: 'Hebdomadaire', status: 'Terminé' },
    { id: 3, name: 'Tontine Commerçants', creator: 'Ibrahima Ndiaye', members: 15, amount: '25000 FCFA', frequency: 'Mensuel', status: 'En attente' },
  ];

  const handleTontinePress = (tontine) => {
    if (tontine.status === 'Démarré') {
      navigation.navigate('TontineDejaDemarree', { tontine });
    } else if (tontine.status === 'En attente') {
      navigation.navigate('PendingTontineDetail', { tontine });
    } else if (tontine.status === 'Terminé') {
      navigation.navigate('Tontineterminee', { tontine });
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Démarré': return { color: '#00A859', borderColor: '#00A859' };
      case 'Terminé': return { color: '#FF0000', borderColor: '#FF0000' };
      case 'En attente': return { color: '#FFA500', borderColor: '#FFA500' };
      default: return {};
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={[styles.title, { flex: 1, textAlign: 'center' }]}>Tontines disponibles</Text>
      </View>

      <Text style={styles.subtitle}>Sélectionnez une tontine pour la rejoindre</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une tontine..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView style={styles.tontineList}>
        {tontines.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())).map((tontine) => (
          <TouchableOpacity
            key={tontine.id}
            style={styles.tontineCard}
            onPress={() => handleTontinePress(tontine)}
          >
            <View style={styles.tontineIcon}>
              <Text style={styles.tontineIconText}>T</Text>
            </View>
            <View style={styles.tontineInfo}>
              <View style={styles.tontineHeader}>
                <Text style={styles.tontineName}>{tontine.name}</Text>
                <View style={[styles.statusBadge, getStatusStyle(tontine.status)]}>
                  <Text style={[styles.statusText, getStatusStyle(tontine.status)]}>{tontine.status}</Text>
                </View>
              </View>
              <Text style={styles.creatorName}>{tontine.creator}</Text>
              <View style={styles.tontineDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="people" size={16} color="#666" />
                  <Text style={styles.detailText}>{tontine.members} membres</Text>
                </View>
                <Text style={styles.amount}>{tontine.amount}</Text>
              </View>
              <Text style={styles.frequency}>{tontine.frequency}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.viewMoreButton}>
        <Text style={styles.viewMoreText}>Voir Plus</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666', paddingHorizontal: 16, marginBottom: 16 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', marginHorizontal: 16, borderRadius: 8, paddingHorizontal: 12, marginBottom: 16 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 16 },
  tontineList: { flex: 1, paddingHorizontal: 16 },
  tontineCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  tontineIcon: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#00A859', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  tontineIconText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  tontineInfo: { flex: 1 },
  tontineHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  tontineName: { fontSize: 16, fontWeight: 'bold' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, borderWidth: 1 },
  statusText: { fontSize: 12, fontWeight: '500' },
  creatorName: { fontSize: 14, color: '#666', marginBottom: 8 },
  tontineDetails: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  detailItem: { flexDirection: 'row', alignItems: 'center' },
  detailText: { marginLeft: 4, color: '#666' },
  amount: { fontSize: 14, fontWeight: '500' },
  frequency: { fontSize: 14, color: '#666' },
  viewMoreButton: { alignItems: 'center', padding: 16, borderTopWidth: 1, borderTopColor: '#eee' },
  viewMoreText: { fontSize: 16, color: '#666' },
});

export default JoinTontineScreen;
