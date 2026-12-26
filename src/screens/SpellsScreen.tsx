import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import React, {useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppStore} from '../store/useAppStore';

export const SpellsScreen: React.FC<StackScreenProps<RootStackParamList, 'Spells'>> = ({
  navigation,
}) => {
  const spells = useAppStore(state => state.spells);
  const [query, setQuery] = useState('');

  const trimmed = query.trim();
  const filtered = spells.filter(spell =>
    spell.name.toLowerCase().includes(trimmed.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Buscar hechizo..."
          placeholderTextColor="#999"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          accessibilityLabel="Buscar hechizo"
          returnKeyType="search"
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        initialNumToRender={15}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {spells.length === 0
              ? 'No hay hechizos cargados. Vuelve al inicio y reintenta la carga.'
              : `Ningún hechizo coincide con «${trimmed}».`}
          </Text>
        }
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('SpellDetail', {id: item.id})}
            accessibilityRole="button"
            accessibilityLabel={item.effect ? `${item.name}. ${item.effect}` : item.name}
            accessibilityHint="Abre el detalle del hechizo"
          >
            <Text style={styles.name}>{item.name}</Text>
            {item.effect ? (
              <Text style={styles.effect} numberOfLines={2}>
                {item.effect}
              </Text>
            ) : null}
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchBar: {
    padding: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#212121',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  listContent: {
    padding: 12,
    paddingTop: 0,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    elevation: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
  },
  effect: {
    fontSize: 13,
    color: '#757575',
    marginTop: 3,
  },
  emptyText: {
    textAlign: 'center',
    color: '#757575',
    marginTop: 24,
    marginHorizontal: 24,
    lineHeight: 20,
  },
});
