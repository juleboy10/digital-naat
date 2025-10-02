import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const NotificationsScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View style={[styles.logoContainer, { flex: 1, alignItems: 'center' }]}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>D</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Activités récentes */}
        <Text style={styles.sectionTitle}>Activités récentes</Text>

        {/* Paiement reçu */}
        <View style={styles.notificationItem}>
          <View style={styles.notificationIcon}>
            <Ionicons name="notifications" size={20} color="#666" />
          </View>
          <View style={styles.notificationContent}>
            <Text style={styles.notificationTitle}>Paiement reçu</Text>
            <Text style={styles.notificationDesc}>
              Paiement de 25.000 FCFA reçu pour tontine Ya Dior
            </Text>
            <Text style={styles.timeText}>Il y a 2h</Text>
          </View>
        </View>

        {/* Rappel Paiement */}
        <View style={styles.notificationItem}>
          <View style={styles.notificationIcon}>
            <Ionicons name="time" size={20} color="#FF0000" />
          </View>
          <View style={styles.notificationContent}>
            <Text style={styles.notificationTitle}>Rappel Paiement</Text>
            <Text style={styles.notificationDesc}>
              Prochaine paiement Prévu pour le 07 Juillet
            </Text>
            <Text style={styles.timeText}>Il y a 1 jour</Text>
          </View>
        </View>

        {/* Nouvelle Tontine */}
        <View style={styles.notificationItem}>
          <View style={styles.notificationIcon}>
            <Ionicons name="information-circle" size={20} color="#00A859" />
          </View>
          <View style={styles.notificationContent}>
            <Text style={styles.notificationTitle}>Nouvelle Tontine</Text>
            <Text style={styles.notificationDesc}>
              Nouvelle tontine disponible à rejoindre
            </Text>
            <Text style={styles.timeText}>Il y a 3 jours</Text>
          </View>
        </View>

        {/* Mises à jour et suggestions */}
        <Text style={styles.sectionTitle}>Mises à jour et suggestions</Text>

        {/* Mises à jour */}
        <View style={styles.updateCard}>
          <View style={styles.updateHeader}>
            <Ionicons name="refresh-circle" size={24} color="#00A859" />
            <Text style={styles.updateTitle}>Mises à jour</Text>
          </View>
          <Text style={styles.updateDesc}>
            La version 2.1 de Digital Naat sera bientôt disponible avec de nouvelles fonctionnalités
          </Text>
        </View>

        {/* Télécharger le rapport */}
        <View style={styles.updateCard}>
          <View style={styles.updateHeader}>
            <Ionicons name="download" size={24} color="#00A859" />
            <Text style={styles.updateTitle}>Télécharger le rapport</Text>
          </View>
          <Text style={styles.updateDesc}>
            Le Rapport Mensuel de votre tontine est disponible
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Télécharger</Text>
          </TouchableOpacity>
        </View>

        {/* Paramètres du compte */}
        <View style={styles.updateCard}>
          <View style={styles.updateHeader}>
            <Ionicons name="settings" size={24} color="#00A859" />
            <Text style={styles.updateTitle}>Paramètres du compte</Text>
          </View>
          <Text style={styles.updateDesc}>
            Compléter votre profil pour une meilleure expérience
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Compléter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00A859',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  notificationDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#999',
  },
  updateCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  updateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  updateTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  updateDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: '#00A859',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default NotificationsScreen; 