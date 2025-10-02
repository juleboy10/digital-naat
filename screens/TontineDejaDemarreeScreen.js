import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const TontineDejaDemarreeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Top Icon */}
      <View style={styles.topIconContainer}>
        <View style={styles.tontineIcon}>
          <Text style={styles.tontineIconText}>D</Text>
        </View>
      </View>

      {/* Main T Icon */}
      <View style={styles.mainIconContainer}>
        <View style={styles.mainTontineIcon}>
          <Text style={styles.mainTontineIconText}>T</Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>Démarré</Text>
        </View>
      </View>

      {/* Tontine Details */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <View style={styles.detailLabel}>
            <Ionicons name="person" size={20} color="#666" />
            <Text style={styles.labelText}>Propriétaire</Text>
          </View>
          <Text style={styles.valueText}>Amadou Diallo</Text>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailLabel}>
            <Ionicons name="people" size={20} color="#666" />
            <Text style={styles.labelText}>Membres</Text>
          </View>
          <Text style={styles.valueText}>12</Text>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailLabel}>
            <Ionicons name="cash" size={20} color="#666" />
            <Text style={styles.labelText}>Montant</Text>
          </View>
          <Text style={styles.valueText}>10.000 FCFA</Text>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailLabel}>
            <Ionicons name="calendar" size={20} color="#666" />
            <Text style={styles.labelText}>Fréquence</Text>
          </View>
          <Text style={styles.valueText}>Mensuel</Text>
        </View>
      </View>

      {/* Locked Message */}
      <View style={styles.lockedContainer}>
        <Ionicons name="lock-closed" size={24} color="#666" />
        <Text style={styles.lockedText}>
          Cette tontine a déjà commencé ses activités et n'accepte plus de nouveaux membres.
        </Text>
      </View>

      {/* Return Button */}
      <TouchableOpacity 
        style={styles.returnButton}
        onPress={() => navigation.navigate('JoinTontine')}
      >
        <Text style={styles.returnButtonText}>Retourner à la Liste</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  topIconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  tontineIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#00A859',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tontineIconText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  mainIconContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  mainTontineIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#00A859',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  mainTontineIconText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  statusContainer: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: '#00A859',
    fontSize: 16,
    fontWeight: '500',
  },
  detailsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  detailLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#666',
  },
  valueText: {
    fontSize: 16,
    fontWeight: '500',
  },
  lockedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    margin: 20,
    padding: 16,
    borderRadius: 8,
  },
  lockedText: {
    flex: 1,
    marginLeft: 12,
    color: '#666',
    fontSize: 14,
    lineHeight: 20,
  },
  returnButton: {
    backgroundColor: '#00A859',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  returnButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default TontineDejaDemarreeScreen; 