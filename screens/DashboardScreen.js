import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.spacer} />
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPress={() => navigation.navigate('ProfileScreen')}>
          <Image
            source={require('../assets/user.png')}
            style={styles.profileIcon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('CreateTontine')}
        >
          <Image
            source={require('../assets/create-tontine.png')}
            style={styles.cardImage}
            resizeMode="contain"
          />
          <Text style={styles.cardText}>Créer une tontine</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('JoinTontine')}
        >
          <Image
            source={require('../assets/join-tontine.png')}
            style={styles.cardImage}
            resizeMode="contain"
          />
          <Text style={styles.cardText}>Rejoindre une tontine</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('Notifications')}
        >
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationText}>1</Text>
          </View>
          <Image
            source={require('../assets/notifications.png')}
            style={styles.cardImage}
            resizeMode="contain"
          />
          <Text style={styles.cardText}>Notifications</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#016559',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  spacer: {
    width: 35, // pour équilibrer l’espace occupé par le bouton profil
  },
  logo: {
    width: 100,
    height: 100,
  },
  profileIcon: {
    width: 35,
    height: 35,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 50,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    position: 'relative',
  },
  cardImage: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006B5E',
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});