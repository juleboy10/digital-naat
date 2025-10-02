import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';

export default function NaatPlayerScreen({ route, navigation }) {
  const { naat } = route.params;
  const [sound, setSound] = useState();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  async function playSound() {
    if (sound) {
      if (isPlaying) {
        await sound.pauseAsync();
        setIsPlaying(false);
      } else {
        await sound.playAsync();
        setIsPlaying(true);
      }
    } else {
      // Note: Remplacer l'URL par celle de votre fichier audio
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: 'https://example.com/naats/' + naat.id + '.mp3' }
      );
      setSound(newSound);
      await newSound.playAsync();
      setIsPlaying(true);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.naatInfo}>
        <Text style={styles.title}>{naat.title}</Text>
        <Text style={styles.artist}>{naat.artist}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.playButton} onPress={playSound}>
          <Ionicons 
            name={isPlaying ? 'pause-circle' : 'play-circle'} 
            size={80} 
            color="#4A90E2" 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  naatInfo: {
    alignItems: 'center',
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  artist: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
  },
  controls: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    padding: 20,
  },
}); 