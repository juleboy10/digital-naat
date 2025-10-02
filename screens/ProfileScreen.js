import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [image, setImage] = useState(null);
  const [tontine, setTontine] = useState(null);

  const phone = '771778589';
  const today = new Date();
  const joinDate = `${today.getDate()} avril ${today.getFullYear()}`;

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission nécessaire', 'Nous avons besoin de la permission pour accéder à votre galerie.');
      }

      const storedImage = await AsyncStorage.getItem('profileImage');
      if (storedImage) {
        setImage(storedImage);
      }
    })();

    const fetchTontine = async () => {
      const storedTontine = await AsyncStorage.getItem('tontine');
      if (storedTontine) {
        setTontine(JSON.parse(storedTontine));
      }
    };
    fetchTontine();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);
      await AsyncStorage.setItem('profileImage', uri);
    }
  };

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Profil</Text>
        <TouchableOpacity>
          <Feather name="edit-2" size={20} color="#016559" />
        </TouchableOpacity>
      </View>

      {/* Photo de profil */}
      <TouchableOpacity style={styles.avatarContainer} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.avatar} />
        ) : (
          <Ionicons name="person-circle-outline" size={100} color="#ccc" />
        )}
      </TouchableOpacity>

      {/* Nom */}
      <Text style={styles.name}>Jule Senghor</Text>
      <Text style={styles.member}>🟢 Nouveau membre</Text>

      {/* Carte infos */}
      <View style={styles.card}>
        <View style={styles.item}>
          <Feather name="phone" size={18} color="#016559" style={styles.icon} />
          <Text style={styles.label}>Téléphone</Text>
          <Text style={styles.value}>{phone}</Text>
        </View>

        <View style={styles.item}>
          <Feather name="calendar" size={18} color="#016559" style={styles.icon} />
          <Text style={styles.label}>Date d'adhésion</Text>
          <Text style={styles.value}>{joinDate}</Text>
        </View>
      </View>

      {/* Déconnexion */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#fff" />
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>

      {tontine && (
        <View style={styles.tontineCard}>
          <Text style={styles.tontineTitle}>Tontine</Text>
          <Text style={styles.tontineItem}>Nom: {tontine.name}</Text>
          <Text style={styles.tontineItem}>Montant: {tontine.amount}</Text>
          <Text style={styles.tontineItem}>Durée: {tontine.duration}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 20, fontWeight: 'bold' },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderColor: '#016559',
    borderWidth: 2,
  },
  name: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#01473c',
  },
  member: {
    textAlign: 'center',
    backgroundColor: '#e9fbd7',
    color: '#4CAF50',
    fontWeight: 'bold',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginTop: 5,
    fontSize: 12,
  },
  card: {
    backgroundColor: '#f6fdfc',
    borderRadius: 15,
    padding: 20,
    marginVertical: 30,
    elevation: 2,
  },
  item: {
    backgroundColor: '#eefaf7',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: { marginRight: 10 },
  label: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#444',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 30,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
  tontineCard: {
    backgroundColor: '#f6fdfc',
    borderRadius: 15,
    padding: 20,
    marginVertical: 30,
    elevation: 2,
  },
  tontineTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  tontineItem: {
    marginBottom: 5,
  },
});
