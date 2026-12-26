import type {StackScreenProps} from '@react-navigation/stack';
import React, {useEffect, useState} from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import type {RootStackParamList} from '../types';
import {useAppStore} from '../store/useAppStore';

export const CharacterDetailScreen: React.FC<
  StackScreenProps<RootStackParamList, 'CharacterDetail'>
> = ({route, navigation}) => {
  const {id} = route.params;
  const character = useAppStore(state => state.getCharacterById(id));
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [id]);

  if (!character) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <Text style={styles.errorText}>Personaje no encontrado</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {character.image && !imageFailed ? (
          <Image
            source={{uri: character.image}}
            style={styles.photo}
            onError={() => setImageFailed(true)}
            accessibilityRole="image"
            accessibilityLabel={`Foto de ${character.name}`}
            accessibilityIgnoresInvertColors
          />
        ) : (
          <View style={styles.avatar} importantForAccessibility="no-hide-descendants">
            <Text style={styles.initial}>{character.name.charAt(0)}</Text>
          </View>
        )}
        <Text style={styles.name} accessibilityRole="header">
          {character.name}
        </Text>
        <Text style={styles.role}>{character.role}</Text>
        {character.house && (
          <View style={styles.detailRow}>
            <Text style={styles.label}>Casa:</Text>
            <Text style={styles.value}>{character.house}</Text>
          </View>
        )}
        <View style={styles.detailRow}>
          <Text style={styles.label}>Sangre:</Text>
          <Text style={styles.value}>{character.bloodStatus ?? 'Desconocida'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Especie:</Text>
          <Text style={styles.value}>{character.species}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Género:</Text>
          <Text style={styles.value}>{character.gender}</Text>
        </View>
        {character.birthDate && (
          <View style={styles.detailRow}>
            <Text style={styles.label}>Nacimiento:</Text>
            <Text style={styles.value}>{character.birthDate}</Text>
          </View>
        )}
        {character.description ? (
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionLabel}>Descripción</Text>
            <Text style={styles.description}>{character.description}</Text>
          </View>
        ) : null}
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel={`Cerrar ficha de ${character.name}`}
        >
          <Text style={styles.closeButtonText}>Cerrar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  photo: {
    width: 180,
    height: 220,
    borderRadius: 16,
    backgroundColor: '#EDE7F6',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#7B1FA2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  initial: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '700',
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#212121',
    textAlign: 'center',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 12,
  },
  label: {
    width: 120,
    fontSize: 15,
    fontWeight: '700',
    color: '#7B1FA2',
  },
  value: {
    fontSize: 15,
    color: '#212121',
  },
  descriptionContainer: {
    width: '100%',
    marginTop: 24,
    alignItems: 'flex-start',
  },
  descriptionLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#757575',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#212121',
    lineHeight: 22,
  },
  closeButton: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    backgroundColor: '#7B1FA2',
    borderRadius: 8,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    color: '#d32f2f',
    textAlign: 'center',
    margin: 24,
    fontSize: 16,
  },
});
