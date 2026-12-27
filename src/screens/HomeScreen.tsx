import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import React, {useCallback, useEffect, useRef} from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';
import {useAppStore} from '../store/useAppStore';
import {getCharacters, getHouses, getSpells} from '../services/api';
import {CharacterCard} from '../components/CharacterCard';
import {AdBanner} from '../components/AdBanner';
import {readCatalogCache, saveCatalogCache} from '../services/cache';

export const HomeScreen: React.FC<StackScreenProps<RootStackParamList, 'Home'>> = ({navigation}) => {
  const {
    characters,
    houses,
    spells,
    isLoading,
    error,
    setCharacters,
    setHouses,
    setSpells,
    setLoading,
    setError,
  } = useAppStore();

  const loadingRef = useRef(false);
  const wasOfflineRef = useRef(false);

  const loadData = useCallback(async () => {
    if (loadingRef.current) {
      return;
    }
    loadingRef.current = true;
    setLoading(true);
    try {
      const [chars, houseList, spellList] = await Promise.all([
        getCharacters(),
        getHouses(),
        getSpells(),
      ]);
      setCharacters(chars);
      setHouses(houseList);
      setSpells(spellList);
      setError(null);
      await saveCatalogCache(chars, spellList);
    } catch {
      setError(
        useAppStore.getState().characters.length > 0
          ? 'Sin conexión: mostrando datos guardados.'
          : 'No se pudieron cargar los datos. Revisa tu conexión.',
      );
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [setCharacters, setHouses, setSpells, setLoading, setError]);

  useEffect(() => {
    let active = true;
    const boot = async () => {
      if (useAppStore.getState().characters.length === 0) {
        const cached = await readCatalogCache();
        if (active && cached) {
          setCharacters(cached.characters);
          setHouses(await getHouses());
          setSpells(cached.spells);
        }
      }
      if (active) loadData();
    };
    boot();
    return () => {
      active = false;
    };
  }, [loadData, setCharacters, setHouses, setSpells]);

  useEffect(() => {
    // Refresca de forma automática cuando vuelve la conexión tras haber estado sin red.
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected === true) {
        if (wasOfflineRef.current) {
          wasOfflineRef.current = false;
          loadData();
        }
      } else if (state.isConnected === false) {
        wasOfflineRef.current = true;
        setError(
          useAppStore.getState().characters.length > 0
            ? 'Sin conexión: mostrando datos guardados.'
            : 'No se pudieron cargar los datos. Revisa tu conexión.',
        );
      }
    });
    return () => unsubscribe();
  }, [loadData, setError]);

  if (isLoading && characters.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#7B1FA2" />
          <Text style={styles.loadingText}>Cargando datos de la API…</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error && characters.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={loadData}
            accessibilityRole="button"
            accessibilityLabel="Reintentar carga de datos"
          >
            <Text style={styles.primaryButtonText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Wiki Potter
        </Text>
        <Text style={styles.subtitle}>Personajes, casas y hechizos de Hogwarts</Text>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Search')}
            accessibilityRole="button"
            accessibilityLabel="Buscar personajes"
          >
            <Text style={styles.actionText}>Buscar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Spells')}
            accessibilityRole="button"
            accessibilityLabel={`Ver hechizos, ${spells.length} disponibles`}
          >
            <Text style={styles.actionText}>Hechizos ({spells.length})</Text>
          </TouchableOpacity>
        </View>
      </View>

      {error ? (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>{error}</Text>
          <TouchableOpacity
            onPress={loadData}
            accessibilityRole="button"
            accessibilityLabel="Reintentar carga de datos"
          >
            <Text style={styles.retryText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <View style={styles.sectionTitle}>
        <Text style={styles.sectionText} accessibilityRole="header">
          Casas de Hogwarts
        </Text>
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
            onPress={() => navigation.navigate('HouseDetail', {id: house.id})}
            accessibilityRole="button"
            accessibilityLabel={`Casa ${house.name}, ${house.animal}`}
            accessibilityHint="Abre el detalle de la casa"
          >
            <View style={[styles.houseColor, {backgroundColor: house.colors.primary}]} />
            <View style={styles.houseInfo}>
              <Text style={styles.houseName}>{house.name}</Text>
              <Text style={styles.houseAnimal}>{house.animal}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sectionTitle}>
        <Text style={styles.sectionText} accessibilityRole="header">
          Personajes ({characters.length})
        </Text>
      </View>
      <FlatList
        data={characters}
        ListEmptyComponent={<Text style={styles.emptyText}>Sin personajes disponibles.</Text>}
        renderItem={({item}) => (
          <CharacterCard
            character={item}
            onPress={id => navigation.navigate('CharacterDetail', {id})}
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        initialNumToRender={12}
        windowSize={7}
      />
      <AdBanner />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
  },
  header: {
    padding: 16,
    paddingBottom: 4,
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
  actions: {
    flexDirection: 'row',
    marginTop: 12,
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#EDE7F6',
    marginRight: 10,
  },
  actionText: {
    color: '#5E35B1',
    fontWeight: '700',
    fontSize: 13,
  },
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#FFF3E0',
  },
  offlineText: {
    flex: 1,
    color: '#8D6E63',
    fontSize: 13,
    marginRight: 8,
  },
  retryText: {
    color: '#7B1FA2',
    fontWeight: '700',
    fontSize: 13,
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
    paddingTop: 8,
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
    paddingBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    color: '#757575',
    marginTop: 24,
  },
  errorText: {
    color: '#d32f2f',
    textAlign: 'center',
    marginHorizontal: 24,
    fontSize: 16,
  },
  primaryButton: {
    marginTop: 16,
    backgroundColor: '#7B1FA2',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
