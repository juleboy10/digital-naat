import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const TontineDashboardScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Apercu');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);


  const tabs = [
    { id: 'Apercu', label: 'Aperçu', icon: 'eye-outline' },
    { id: 'Membres', label: 'Membres', icon: 'people-outline' },
    { id: 'Paiements', label: 'Paiements', icon: 'cash-outline' },
    { id: 'Parametre', label: 'Paramètre', icon: 'settings-outline' },
  ];

  const membres = [
    { id: '1', name: 'Administrateur', role: 'Gérante du tontine', status: 'Confirmé', paid: false },
    { id: '2', name: 'Mor Aby Wade', role: 'Membre', status: 'Confirmé', paid: false },
    { id: '3', name: 'Rokhaya Seck', role: 'Membre', status: 'Confirmé', paid: false },
    { id: '4', name: 'Amina Dème', role: 'Membre', status: 'Confirmé', paid: false },
    { id: '5', name: 'Pape Yoro Diop', role: 'Membre', status: 'Confirmé', paid: false },
    { id: '6', name: 'Khady Dieng', role: 'Membre', status: 'Confirmé', paid: false },
    { id: '7', name: 'Ablaye Ndour', role: 'Membre', status: 'Confirmé', paid: false },
    { id: '8', name: 'Membre 8', role: 'Membre', status: 'En attente', paid: false },
    { id: '9', name: 'Membre 9', role: 'Membre', status: 'En attente', paid: false },
    { id: '10', name: 'Membre 10', role: 'Membre', status: 'En attente', paid: false },
  ];

  const profileOptions = [
    { icon: 'person-outline', label: 'Mon Profil' },
    { icon: 'settings-outline', label: 'Paramètres' },
    { icon: 'help-circle-outline', label: 'Aide' },
    { icon: 'log-out-outline', label: 'Déconnexion' },
  ];

  const renderApercuTab = () => (
    <View style={styles.apercuContainer}>
      <View style={styles.montantCard}>
        <Text style={styles.montantTitle}>Montant Total</Text>
        <Text style={styles.montantValue}>50.000 FCFA</Text>
        <View style={styles.montantDetails}>
          <View>
            <Text style={styles.detailLabel}>prochaine tour</Text>
            <Text style={styles.detailValue}>14 Juin</Text>
          </View>
          <View>
            <Text style={styles.detailLabel}>Bénéficiaire</Text>
            <Text style={styles.detailValue}>Utilisateur</Text>
          </View>
        </View>
      </View>

      <View style={styles.participantsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Participants (10)</Text>
          <TouchableOpacity style={styles.inviteButton}>
            <Text style={styles.inviteButtonText}>+ Inviter</Text>
          </TouchableOpacity>
        </View>

        {membres.slice(0, 3).map((membre) => (
          <View key={membre.id} style={styles.participantItem}>
            <View style={styles.participantInfo}>
              <View style={styles.participantInitial}>
                <Text style={styles.initialText}>{membre.name[0]}</Text>
              </View>
              <View>
                <Text style={styles.participantName}>{membre.name}</Text>
                <Text style={styles.participantRole}>{membre.role}</Text>
              </View>
            </View>
            <View style={[
              styles.statusBadge,
              { backgroundColor: membre.status === 'Confirmé' ? '#E8F5E9' : '#FFF3E0' }
            ]}>
              <Text style={[
                styles.statusText,
                { color: membre.status === 'Confirmé' ? '#2E7D32' : '#EF6C00' }
              ]}>
                {membre.status}
              </Text>
            </View>
          </View>
        ))}

        <TouchableOpacity 
          style={styles.viewAllButton}
          onPress={() => setActiveTab('Membres')}
        >
          <Text style={styles.viewAllText}>Voir tous les participants</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.paymentsSection}>
        <Text style={styles.sectionTitle}>Paiement récents</Text>
        <View style={styles.emptyPayments}>
          <Ionicons name="calendar-outline" size={40} color="#666" />
          <Text style={styles.emptyPaymentsText}>Les paiements apparaîtront ici</Text>
        </View>
        <TouchableOpacity 
          style={styles.managePaymentsButton}
          onPress={() => setActiveTab('Paiements')}
        >
          <Text style={styles.managePaymentsText}>Gérer les paiements</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderPaiementsTab = () => (
    <View style={styles.paiementsContainer}>
      <View style={styles.paiementsHeader}>
        <Text style={styles.paiementsTitle}>Gestion des Paiements</Text>
        <TouchableOpacity style={styles.nouveauPaiementButton}>
          <Text style={styles.nouveauPaiementText}>+ Nouveau Paiement</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.prochainPaiementCard}>
        <Text style={styles.prochainPaiementTitle}>Prochaine Paiement</Text>
        <View style={styles.paiementDetails}>
          <View>
            <Text style={styles.paiementLabel}>Montant à payer</Text>
            <Text style={styles.montantText}>5.000 FCFA</Text>
          </View>
          <View>
            <Text style={styles.paiementLabel}>Bénéficiaire</Text>
            <Text style={styles.beneficiaireText}>Utilisateur</Text>
          </View>
        </View>
        <TouchableOpacity
  style={styles.effectuerPaiementButton}
  onPress={() => setShowPaymentModal(true)}
>
  <Text style={styles.effectuerPaiementText}>Effectuer un paiement</Text>
</TouchableOpacity>

      </View>

      <View style={styles.historiqueContainer}>
        <Text style={styles.historiqueTitle}>Historique des Paiements</Text>
        <View style={styles.emptyHistorique}>
          <Ionicons name="calendar-outline" size={40} color="#666" />
          <Text style={styles.emptyText}>Les paiements apparaîtront ici</Text>
        </View>
        <TouchableOpacity style={styles.voirPaiementsButton}>
          <Text style={styles.voirPaiementsText}>voir mes paiements</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderMembresTab = () => (
    <View style={styles.membresContainer}>
      <View style={styles.membresHeader}>
        <Text style={styles.membresTitle}>Gestion des Membres</Text>
        <TouchableOpacity style={styles.inviteButton}>
          <Text style={styles.inviteButtonText}>+ Inviter</Text>
        </TouchableOpacity>
      </View>

      {membres.map((membre) => (
        <View key={membre.id} style={styles.membreItem}>
          <View style={styles.membreInfo}>
            <View style={styles.membreIconContainer}>
              <Ionicons name="person-circle-outline" size={24} color="#006B5E" />
            </View>
            <View>
              <Text style={styles.membreName}>{membre.name}</Text>
              <Text style={styles.membreRole}>
                {membre.role} : {membre.status}
              </Text>
            </View>
          </View>
          <View style={styles.paiementStatus}>
            <Text style={styles.nonPayeText}>Non Payé</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.inviterNouveauButton}>
        <Text style={styles.inviterNouveauText}>Inviter un nouveau Membres</Text>
      </TouchableOpacity>
    </View>
  );

  const renderParametreTab = () => (
    <View style={styles.parametreContainer}>
      <View style={styles.parametreHeader}>
        <Text style={styles.parametreTitle}>Paramètres de la tontine</Text>
        <TouchableOpacity style={styles.sauvegarderButton}>
          <Text style={styles.sauvegarderText}>+ Sauvegarder</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Information générales</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Nom :</Text>
          <Text style={styles.infoValue}>Naat Marché Sam</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Code :</Text>
          <Text style={styles.infoValue}>T41ZDY1D09NCC964WSIC</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fréquence :</Text>
          <Text style={styles.infoValue}>Mensuel</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Cagnotte :</Text>
          <Text style={styles.infoValue}>50.000 FCFA</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Montant d'un main :</Text>
          <Text style={styles.infoValue}>5.000 FCFA</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Limite :</Text>
          <Text style={styles.infoValue}>10 Mois</Text>
        </View>
      </View>

      <View style={styles.securityCard}>
        <Text style={styles.sectionTitle}>Sécurité</Text>
        <TouchableOpacity style={styles.changeCodeButton}>
          <Text style={styles.changeCodeText}>Changer le code de votre tontine</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.deleteButton}>
        <Text style={styles.deleteText}>Supprimer cette tontine</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <TouchableOpacity onPress={() => setShowProfileMenu(true)}>
          <View style={styles.profileIcon}>
            <Ionicons name="person-circle-outline" size={24} color="black" />
          </View>
        </TouchableOpacity>
      </View>
      <Modal
  visible={showPaymentModal}
  transparent={true}
  animationType="slide"
  onRequestClose={() => setShowPaymentModal(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>
      <Text style={styles.modalTitle}>Choisir un mode de paiement</Text>
      <Text style={styles.modalSubtitle}>Montant à payer : <Text style={{ fontWeight: 'bold' }}>5 000 FCFA</Text></Text>

      {/* Orange Money */}
      <TouchableOpacity style={styles.paymentOption}>
        <Image source={require('../assets/orange-mooney.png')} style={styles.paymentIcon} />
        <View>
          <Text style={styles.paymentTitle}>Orange Money</Text>
          <Text style={styles.paymentSubtitle}>Paiement mobile</Text>
        </View>
      </TouchableOpacity>

      {/* Wave */}
      <TouchableOpacity style={styles.paymentOption}>
        <Image source={require('../assets/wave.png')} style={styles.paymentIcon} />
        <View>
          <Text style={styles.paymentTitle}>Wave</Text>
          <Text style={styles.paymentSubtitle}>Paiement mobile</Text>
        </View>
      </TouchableOpacity>

      {/* Annuler */}
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => setShowPaymentModal(false)}
      >
        <Text style={styles.cancelText}>Annuler</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>


      <Modal
        visible={showProfileMenu}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowProfileMenu(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowProfileMenu(false)}
        >
          <View style={styles.profileMenu}>
            <View style={styles.profileHeader}>
              <View style={styles.profileAvatar}>
                <Ionicons name="person-circle" size={50} color="#00A859" />
              </View>
              <Text style={styles.profileName}>John Doe</Text>
              <Text style={styles.profileEmail}>john.doe@example.com</Text>
            </View>
            <ScrollView style={styles.profileOptions}>
              {profileOptions.map((option, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.profileOption}
                  onPress={() => {
                    setShowProfileMenu(false);
                    // Handle option press here
                  }}
                >
                  <Ionicons name={option.icon} size={24} color="#666" />
                  <Text style={styles.profileOptionText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      <View style={styles.tontineInfo}>
        <Text style={styles.tontineName}>Naat Marché Sam</Text>
        <Text style={styles.tontineCode}>Code : T41ZDY1D09NCC964WSIC</Text>
      </View>

      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.activeTab]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Ionicons name={tab.icon} size={20} color={activeTab === tab.id ? '#006B5E' : '#666'} />
            <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 'Apercu' ? renderApercuTab() : null}
      {activeTab === 'Membres' ? renderMembresTab() : null}
      {activeTab === 'Paiements' ? renderPaiementsTab() : null}
      {activeTab === 'Parametre' ? renderParametreTab() : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  tontineInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  tontineName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  tontineCode: {
    fontSize: 12,
    color: '#666',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    marginBottom: 16,
    backgroundColor: '#F5F5F5',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#006B5E',
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  activeTabText: {
    color: '#006B5E',
  },
  // Styles pour la vue Paiements
  paiementsContainer: {
    padding: 16,
  },
  paiementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  paiementsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  nouveauPaiementButton: {
    backgroundColor: '#006B5E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  nouveauPaiementText: {
    color: '#fff',
    fontSize: 14,
  },
  prochainPaiementCard: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  prochainPaiementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006B5E',
    marginBottom: 12,
  },
  paiementDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  paiementLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  montantText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#006B5E',
  },
  beneficiaireText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#006B5E',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  
  modalSubtitle: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    marginBottom: 20,
  },
  
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },
  
  paymentIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  
  paymentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  paymentSubtitle: {
    fontSize: 12,
    color: '#777',
  },
  
  cancelButton: {
    alignItems: 'center',
    marginTop: 10,
  },
  
  cancelText: {
    color: '#006B5E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  
  modalSubtitle: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    marginBottom: 20,
  },
  
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },
  
  paymentIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  
  paymentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  paymentSubtitle: {
    fontSize: 12,
    color: '#777',
  },
  
  cancelButton: {
    alignItems: 'center',
    marginTop: 10,
  },
  
  cancelText: {
    color: '#006B5E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  
  modalSubtitle: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    marginBottom: 20,
  },
  
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },
  
  paymentIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  
  paymentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  paymentSubtitle: {
    fontSize: 12,
    color: '#777',
  },
  
  cancelButton: {
    alignItems: 'center',
    marginTop: 10,
  },
  
  cancelText: {
    color: '#006B5E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  
  modalSubtitle: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    marginBottom: 20,
  },
  
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },
  
  paymentIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  
  paymentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  paymentSubtitle: {
    fontSize: 12,
    color: '#777',
  },
  
  cancelButton: {
    alignItems: 'center',
    marginTop: 10,
  },
  
  cancelText: {
    color: '#006B5E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  effectuerPaiementButton: {
    backgroundColor: '#006B5E',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  effectuerPaiementText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  historiqueContainer: {
    marginTop: 20,
  },
  historiqueTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  emptyHistorique: {
    backgroundColor: '#F5F5F5',
    padding: 32,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyText: {
    color: '#666',
    marginTop: 8,
  },
  voirPaiementsButton: {
    borderWidth: 1,
    borderColor: '#006B5E',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  voirPaiementsText: {
    color: '#006B5E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Styles pour la vue Membres
  membresContainer: {
    padding: 16,
  },
  membresHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  membresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  inviteButton: {
    backgroundColor: '#006B5E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  inviteButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  membreItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  membreInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  membreIconContainer: {
    marginRight: 12,
  },
  membreName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  membreRole: {
    fontSize: 12,
    color: '#666',
  },
  paiementStatus: {
    backgroundColor: '#FFE0E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  nonPayeText: {
    color: '#D32F2F',
    fontSize: 12,
    fontWeight: 'bold',
  },
  inviterNouveauButton: {
    backgroundColor: '#006B5E',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  inviterNouveauText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Styles pour la vue Aperçu
  apercuContainer: {
    padding: 16,
  },
  montantCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    elevation: 2,
    marginBottom: 20,
  },
  montantTitle: {
    fontSize: 16,
    color: '#666',
  },
  montantValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  montantDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  participantsSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  participantItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  participantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantInitial: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#006B5E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  initialText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  participantName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  participantRole: {
    fontSize: 12,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  viewAllButton: {
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#006B5E',
    borderRadius: 8,
    marginTop: 8,
  },
  viewAllText: {
    color: '#006B5E',
    fontSize: 14,
    fontWeight: 'bold',
  },
  paymentsSection: {
    marginTop: 20,
  },
  emptyPayments: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    marginVertical: 16,
  },
  emptyPaymentsText: {
    color: '#666',
    marginTop: 8,
  },
  managePaymentsButton: {
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#006B5E',
    borderRadius: 8,
  },
  managePaymentsText: {
    color: '#006B5E',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Styles pour la vue Paramètres
  parametreContainer: {
    padding: 16,
  },
  parametreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  parametreTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sauvegarderButton: {
    backgroundColor: '#006B5E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  sauvegarderText: {
    color: '#fff',
    fontSize: 14,
  },
  infoCard: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    width: 140,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#006B5E',
  },
  securityCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  changeCodeButton: {
    marginTop: 8,
  },
  changeCodeText: {
    color: '#D32F2F',
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: '#D32F2F',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  deleteText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileIcon: {
    padding: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  profileMenu: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
  },
  profileOptions: {
    marginTop: 10,
  },
  profileOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  profileOptionText: {
    fontSize: 16,
    marginLeft: 15,
    color: '#333',
  },
});

export default TontineDashboardScreen;