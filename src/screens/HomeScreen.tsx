import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import React, {useEffect} from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  ScrollView,
  SectionList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppStore} from '../store/useAppStore';
import {getCharacters, getHouses} from '../services/api';
import {CharacterCard} from '../components/CharacterCard';
import {MOCK_CHARACTERS, MOCK_HOUSES} from '../data/mockData';
import type {House} from '../types';

export const HomeScreen: React.FC<StackScreenProps<RootStackParamList, 'Home'>> = ({navigation}) => {
  const [houseName, selectHouse] = React.useState('');
  const {characters, houses, isLoading, error, setCharacters, setHouses, setLoading, setError} =
    useAppStore();

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const [chars, houseList] = __DEV__ ? await Promise.all([getCharacters(), getHouses()]) : [MOCK_CHARACTERS, MOCK_HOUSES];
        if (mounted) {
          setCharacters(chars);
          setHouses(houseList);
        }
      } catch (err) {
        if (mounted) setError('No se pudieron cargar los datos');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadData();
    return () => {
      mounted = false;
    };
  }, [setCharacters, setHouses, setLoading, setError]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color="#7B1FA2" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Wiki Potter</Text>
        <Text style={styles.subtitle}>Personajes y casas de Hogwarts</Text>
      </View>

      <View style={styles.sectionTitle}>
        <Text style={styles.sectionText}>Casas de Hogwarts</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.housesScroll}
      >
        {houses.map((house) => (
          <TouchableOpacity
            key={house.id}
            style={styles.houseCard}
            onPress={() => selectHouse(houseName === house.name ? '' : house.name)}
          >
            <View style={styles.houseColor} />
            <View style={styles.houseInfo}>
              <Text style={styles.houseName}>{house.name}</Text>
              <Text style={styles.houseAnimal}>{house.animal}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sectionTitle}>
        <Text style={styles.sectionText}>{houseName || 'Personajes'}</Text>
        <Text onPress={() => navigation.navigate('Search')}>Buscar</Text>
      </View>
      <FlatList
        data={houseName ? characters.filter(c => c.house === houseName) : characters}
        ListEmptyComponent={<Text>Sin personajes para esta casa.</Text>}
        renderItem={({item}) => (
          <CharacterCard character={item} onPress={id => navigation.navigate('CharacterDetail', {id})} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#7B1FA2',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  sectionTitle: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  sectionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
  },
  housesScroll: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  houseCard: {
    width: 150,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginRight: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  houseColor: {
    height: 8,
    borderRadius: 4,
  },
  houseInfo: {
    marginTop: 8,
  },
  houseName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
  },
  houseAnimal: {
    fontSize: 12,
    color: '#757575',
  },
  listContent: {
    padding: 8,
  },
  errorText: {
    color: '#d32f2f',
    textAlign: 'center',
    margin: 24,
    fontSize: 16,
  },
});
