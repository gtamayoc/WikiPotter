import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import React, {useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppStore} from '../store/useAppStore';
import {CharacterCard} from '../components/CharacterCard';

export const SearchScreen: React.FC<StackScreenProps<RootStackParamList, 'Search'>> = ({navigation}) => {
  const {characters, searchQuery, setSearchQuery} = useAppStore();
  const [query, setQuery] = useState('');

  const filtered = characters.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar personaje..."
          placeholderTextColor="#999"
          value={query}
          onChangeText={text => {
            setQuery(text);
            setSearchQuery(text);
          }}
        />
        <TouchableOpacity style={styles.clearButton} onPress={() => setQuery('')}>
          <Text style={styles.clearText}>✕</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={filtered}
        renderItem={({item}) => (
          <CharacterCard character={item} onPress={id => navigation.navigate('CharacterDetail', {id})} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No se encontraron personajes</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchBarContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#212121',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginRight: 8,
  },
  clearButton: {
    padding: 8,
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 18,
    color: '#757575',
  },
  listContent: {
    padding: 8,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 32,
    fontSize: 16,
  },
});
