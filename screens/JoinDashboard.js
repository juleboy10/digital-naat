import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Image } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';

const JoinDashboard = () => {
  const [activeTab, setActiveTab] = useState('Apercu');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const membres = [
    { id: '1', name: 'Administrateur', role: 'Gérante du tontine', status: 'Confirmé' },
    { id: '2', name: 'Mor Aby Wade', role: 'Membre', status: 'Confirmé' },
    { id: '3', name: 'Rokhaya Seck', role: 'Membre', status: 'Confirmé' },
    { id: '4', name: 'Amina Dème', role: 'Membre', status: 'Confirmé' },
    { id: '5', name: 'Khady Dieng', role: 'Membre', status: 'En attente' },
  ];

  const renderApercuTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.montantCard}>
        <Text style={styles.montantTitle}>Montant Total</Text>
        <Text style={styles.montantValue}>50.000 FCFA</Text>
        <View style={styles.montantDetails}>
          <View>
            <Text style={styles.detailLabel}>Prochaine tour</Text>
            <Text style={styles.detailValue}>14 Juin</Text>
          </View>
          <View>
            <Text style={styles.detailLabel}>Bénéficiaire</Text>
            <Text style={styles.detailValue}>Utilisateur</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderMembresTab = () => (
    <ScrollView style={styles.tabContent}>
      {membres.map((membre) => (
        <View key={membre.id} style={styles.membreItem}>
          <View style={styles.membreInfo}>
            <Ionicons name="person-circle-outline" size={24} color="#006B5E" style={{ marginRight: 10 }} />
            <View>
              <Text style={styles.membreName}>{membre.name}</Text>
              <Text style={styles.membreRole}>
                {membre.role} : {membre.status}
              </Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderPaiementsTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.paiementCard}>
        <Text style={styles.sectionTitle}>Montant à payer : 5.000 FCFA</Text>
        <Text style={{ marginBottom: 20 }}>Bénéficiaire : Utilisateur</Text>
        <TouchableOpacity style={styles.effectuerPaiementButton} onPress={() => setShowPaymentModal(true)}>
          <Text style={styles.effectuerPaiementText}>Effectuer un paiement</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Tontine Rejointe</Text>
      </View>

      {/* Onglets */}
      <View style={styles.tabBar}>
        {['Apercu', 'Membres', 'Paiements'].map((tab) => {
          const tabItem = {
            Apercu: { icon: 'eye-outline', label: 'Aperçu' },
            Membres: { icon: 'people-outline', label: 'Membres' },
            Paiements: { icon: 'cash-outline', label: 'Paiements' },
          }[tab];
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tabButton, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Ionicons name={tabItem.icon} size={20} color={activeTab === tab ? '#006B5E' : '#999'} />
              <Text style={[styles.tabText, activeTab === tab && styles.activeText]}>{tabItem.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Content par onglet */}
      {activeTab === 'Apercu' && renderApercuTab()}
      {activeTab === 'Membres' && renderMembresTab()}
      {activeTab === 'Paiements' && renderPaiementsTab()}

      {/* Modal de paiement */}
      <Modal visible={showPaymentModal} transparent animationType="fade" onRequestClose={() => setShowPaymentModal(false)}>
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowPaymentModal(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choisir un mode de paiement</Text>
            <Text style={{ textAlign: 'center', marginVertical: 10 }}>
              Montant à payer: <Text style={{ fontWeight: 'bold' }}>5 000 FCFA</Text>
            </Text>
            <TouchableOpacity style={styles.paymentOption}>
              <Image source={require('../assets/orange-mooney.png')} style={styles.paymentIcon} />
              <View>
                <Text style={styles.paymentLabel}>Orange Money</Text>
                <Text style={styles.paymentSub}>Paiement mobile</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.paymentOption}>
              <Image source={require('../assets/wave.png')} style={styles.paymentIcon} />
              <View>
                <Text style={styles.paymentLabel}>Wave</Text>
                <Text style={styles.paymentSub}>Paiement mobile</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowPaymentModal(false)} style={styles.cancelButton}>
              <Text style={{ color: '#006B5E' }}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 18, fontWeight: 'bold' },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tabButton: { alignItems: 'center', paddingVertical: 10 },
  tabText: { fontSize: 12, color: '#999', marginTop: 4 },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#006B5E' },
  activeText: { color: '#006B5E' },
  tabContent: { padding: 20 },
  montantCard: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  montantTitle: { fontSize: 16, color: '#666' },
  montantValue: { fontSize: 24, fontWeight: 'bold', marginVertical: 8 },
  montantDetails: { flexDirection: 'row', justifyContent: 'space-between' },
  detailLabel: { fontSize: 12, color: '#666' },
  detailValue: { fontSize: 14, fontWeight: 'bold' },
  membreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  membreInfo: { flexDirection: 'row', alignItems: 'center' },
  membreName: { fontSize: 16, fontWeight: 'bold' },
  membreRole: { fontSize: 12, color: '#666' },
  paiementCard: {
    backgroundColor: '#F5F5F5',
    padding: 20,
    borderRadius: 10,
  },
  effectuerPaiementButton: {
    backgroundColor: '#006B5E',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  effectuerPaiementText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: {
    backgroundColor: '#fff',
    width: '85%',
    padding: 20,
    borderRadius: 16,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    marginVertical: 6,
  },
  paymentIcon: { width: 40, height: 40, marginRight: 14, resizeMode: 'contain' },
  paymentLabel: { fontSize: 16, fontWeight: 'bold' },
  paymentSub: { fontSize: 12, color: '#888' },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 12,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
});

export default JoinDashboard;
