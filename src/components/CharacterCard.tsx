import React, {useState} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import type {Character} from '../types';

type Props = {
  character: Character;
  onPress: (id: string) => void;
};

export const CharacterCard: React.FC<Props> = ({character, onPress}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(character.image) && !imageFailed;

  const label = [character.name, character.role, character.house]
    .filter(Boolean)
    .join(', ');

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(character.id)}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Abre la ficha del personaje"
    >
      {showImage ? (
        <Image
          source={{uri: character.image ?? undefined}}
          style={styles.avatar}
          onError={() => setImageFailed(true)}
          accessibilityIgnoresInvertColors
          accessibilityLabel={`Foto de ${character.name}`}
        />
      ) : (
        <View style={styles.avatar} importantForAccessibility="no-hide-descendants">
          <Text style={styles.initial}>{character.name.charAt(0)}</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{character.name}</Text>
        {character.role ? <Text style={styles.role}>{character.role}</Text> : null}
        {character.house ? <Text style={styles.house}>{character.house}</Text> : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 6,
    marginHorizontal: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#7B1FA2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  initial: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#212121',
  },
  role: {
    fontSize: 13,
    color: '#757575',
    marginTop: 2,
  },
  house: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7B1FA2',
    marginTop: 4,
  },
});
