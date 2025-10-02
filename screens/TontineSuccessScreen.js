import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert, Linking } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Colors from '../constants/Colors';
import * as Clipboard from 'expo-clipboard';

export default function TontineSuccessScreen({ navigation }) {
  const [tontineCode, setTontineCode] = useState('');

  // Générer un code aléatoire une seule fois à l’ouverture de l’écran
  useEffect(() => {
    const generateCode = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let code = '';
      for (let i = 0; i < 18; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setTontineCode(code);
    };

    generateCode();
  }, []);

  // Copier dans le presse-papiers
  const copyToClipboard = () => {
    Clipboard.setStringAsync(tontineCode);
    Alert.alert('Code copié', 'Le code a été copié dans le presse-papiers.');
  };

  // Partage via WhatsApp
  const shareOnWhatsApp = () => {
    const message = `Rejoins ma tontine sur Digital NAT avec ce code : ${tontineCode}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Erreur', 'Impossible d’ouvrir WhatsApp.');
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Image de la tontine */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/create-tontine.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Message de succès */}
        <View style={styles.successBox}>
          <Text style={styles.successText}>Tontine créée avec succès</Text>
          <Feather name="check" size={20} color="#fff" style={{ marginLeft: 10 }} />
        </View>

        {/* Code de tontine */}
        <Text style={styles.codeLabel}>Votre code tontine:</Text>
        <View style={styles.codeContainer}>
          <Text style={styles.codeText}>{tontineCode}</Text>
          <TouchableOpacity onPress={copyToClipboard}>
            <Feather name="copy" size={20} color="#444" />
          </TouchableOpacity>
        </View>

        {/* Invitation */}
        <View style={styles.inviteBox}>
          <Text style={styles.inviteTitle}>Invitez des participants</Text>
          <Text style={styles.inviteDescription}>
            Partagez votre code tontine pour que des participants puissent rejoindre votre groupe
          </Text>

          <TouchableOpacity style={styles.whatsappButton} onPress={shareOnWhatsApp}>
            <Feather name="share-2" size={16} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.whatsappText}>Partager via WhatsApp</Text>
          </TouchableOpacity>
        </View>

        {/* Bouton vers tableau */}
        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => navigation.navigate('TontineDashboard')}
        >
          <Text style={styles.dashboardText}>Continuer vers le tableau de gestion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  logoContainer: {
    marginTop: 30,
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
  },
  successBox: {
    backgroundColor: '#016559',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  successText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  codeLabel: {
    fontSize: 16,
    color: '#444',
    marginBottom: 10,
  },
  codeContainer: {
    backgroundColor: '#e8f0ef',
    borderRadius: 20,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 25,
  },
  codeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  inviteBox: {
    backgroundColor: '#f1faf8',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  inviteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#016559',
    marginBottom: 10,
  },
  inviteDescription: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
    fontSize: 14,
  },
  whatsappButton: {
    backgroundColor: '#016559',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
  },
  whatsappText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  dashboardButton: {
    backgroundColor: '#a6ce39',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  dashboardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
