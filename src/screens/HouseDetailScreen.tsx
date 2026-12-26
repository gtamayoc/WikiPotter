import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import React from 'react';
import {FlatList, SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import {useAppStore} from '../store/useAppStore';
import {HOUSES} from '../data/houses';
import {CharacterCard} from '../components/CharacterCard';

export const HouseDetailScreen: React.FC<
  StackScreenProps<RootStackParamList, 'HouseDetail'>
> = ({route, navigation}) => {
  const {id} = route.params;
  const house = useAppStore(state => state.getHouseById(id)) ?? HOUSES.find(h => h.id === id);
  const characters = useAppStore(state => state.characters);

  if (!house) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.center}>
          <Text style={styles.emptyText}>Casa no encontrada.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const members = characters.filter(
    character => character.house?.toLowerCase() === house.name.toLowerCase(),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={members}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        ListHeaderComponent={
          <View>
            <View style={[styles.banner, {backgroundColor: house.colors.primary}]}>
              <View
                style={[styles.colorStripe, {backgroundColor: house.colors.secondary}]}
              />
              <Text style={styles.houseName} accessibilityRole="header">
                {house.name}
              </Text>
              <Text style={styles.description}>{house.description}</Text>
            </View>
            <View style={styles.details}>
              <DetailRow label="Fundador" value={house.founder} />
              <DetailRow label="Animal" value={house.animal} />
              <DetailRow label="Elemento" value={house.element} />
              <DetailRow label="Sala común" value={house.commonRoom} />
              <View style={styles.colorsRow}>
                <Text style={styles.label}>Colores</Text>
                <View style={styles.swatches}>
                  <View
                    style={[styles.swatch, {backgroundColor: house.colors.primary}]}
                    accessible
                    accessibilityRole="image"
                    accessibilityLabel={`Color primario ${house.colors.primary}`}
                  />
                  <View
                    style={[styles.swatch, {backgroundColor: house.colors.secondary}]}
                    accessible
                    accessibilityRole="image"
                    accessibilityLabel={`Color secundario ${house.colors.secondary}`}
                  />
                </View>
              </View>
            </View>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              Miembros ({members.length})
            </Text>
            {members.length === 0 && (
              <Text style={styles.emptyText}>
                No hay miembros de esta casa cargados.
              </Text>
            )}
          </View>
        }
        renderItem={({item}) => (
          <CharacterCard
            character={item}
            onPress={characterId =>
              navigation.navigate('CharacterDetail', {id: characterId})
            }
          />
        )}
      />
    </SafeAreaView>
  );
};

const DetailRow: React.FC<{label: string; value: string}> = ({label, value}) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContent: {
    paddingBottom: 24,
  },
  banner: {
    padding: 20,
    paddingTop: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  colorStripe: {
    height: 6,
    width: 64,
    borderRadius: 3,
    marginBottom: 10,
  },
  houseName: {
    fontSize: 30,
    fontWeight: '800',
    color: '#fff',
  },
  description: {
    fontSize: 15,
    color: '#fff',
    marginTop: 6,
    opacity: 0.95,
  },
  details: {
    margin: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  colorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
  },
  label: {
    fontSize: 14,
    color: '#757575',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    flexShrink: 1,
    textAlign: 'right',
  },
  swatches: {
    flexDirection: 'row',
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#757575',
    margin: 24,
  },
});
