import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Liste temporaire de naats (à remplacer par une vraie API ou base de données)
const NAATS = [
  { id: '1', title: 'Muhammad Ka Roza', artist: 'Junaid Jamshed' },
  { id: '2', title: 'Mera Dil Badal De', artist: 'Junaid Jamshed' },
  { id: '3', title: 'Madinah Madinah', artist: 'Qari Waheed Zafar' },
  { id: '4', title: 'Tajdar-e-Haram', artist: 'Atif Aslam' },
  { id: '5', title: 'Mustafa Jaan-e-Rehmat', artist: 'Owais Raza Qadri' },
];

export default function HomeScreen() {
  const navigation = useNavigation();

  const renderNaatItem = ({ item }) => (
    <TouchableOpacity
      style={styles.naatItem}
      onPress={() => navigation.navigate('NaatPlayer', { naat: item })}
    >
      <View>
        <Text style={styles.naatTitle}>{item.title}</Text>
        <Text style={styles.naatArtist}>{item.artist}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.profileIcon}>
          <Ionicons name="person-circle-outline" size={30} color="#00A859" />
        </TouchableOpacity>
      </View>

      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => navigation.navigate('CreateTontine')}
      >
        <Image
          source={require('../assets/create-tontine.png')}
          style={styles.menuIcon}
          resizeMode="contain"
        />
        <Text style={styles.menuText}>Créer une tontine</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => navigation.navigate('JoinTontine')}
      >
        <Image
          source={require('../assets/join-tontine.png')}
          style={styles.menuIcon}
          resizeMode="contain"
        />
        <Text style={styles.menuText}>Rejoindre une tontine</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => navigation.navigate('Notifications')}
      >
        <View style={styles.notificationContainer}>
          <Ionicons name="notifications-outline" size={40} color="#00A859" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>1</Text>
          </View>
        </View>
        <Text style={styles.menuText}>Notifications</Text>
      </TouchableOpacity>

      <FlatList
        data={NAATS}
        renderItem={renderNaatItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#006B5E',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  profileIcon: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  logo: {
    width: 120,
    height: 120,
  },
  menuItem: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  menuIcon: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  menuText: {
    color: '#006B5E',
    fontSize: 18,
    fontWeight: 'bold',
  },
  notificationContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  naatItem: {
    padding: 16,
    backgroundColor: '#fff',
  },
  naatTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  naatArtist: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
}); 