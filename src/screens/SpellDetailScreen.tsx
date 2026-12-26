import type {StackScreenProps} from '@react-navigation/stack';
import type {RootStackParamList} from '../types';
import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useAppStore} from '../store/useAppStore';

export const SpellDetailScreen: React.FC<
  StackScreenProps<RootStackParamList, 'SpellDetail'>
> = ({route}) => {
  const {id} = route.params;
  const spell = useAppStore(state => state.getSpellById(id));

  if (!spell) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Hechizo no encontrado.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.name} accessibilityRole="header">
          {spell.name}
        </Text>
        <View style={styles.card}>
          {spell.incantation ? (
            <Row label="Conjuro" value={spell.incantation} />
          ) : null}
          {spell.type ? <Row label="Tipo" value={spell.type} /> : null}
          {spell.effect ? <Row label="Efecto" value={spell.effect} /> : null}
          {spell.light ? <Row label="Luz" value={spell.light} /> : null}
        </View>
        {spell.description ? (
          <View style={styles.card}>
            <Text style={styles.label}>Descripción</Text>
            <Text style={styles.description}>{spell.description}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const Row: React.FC<{label: string; value: string}> = ({label, value}) => (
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
  content: {
    padding: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#7B1FA2',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
  },
  row: {
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  label: {
    fontSize: 13,
    color: '#757575',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#212121',
    marginTop: 2,
  },
  description: {
    fontSize: 15,
    color: '#212121',
    marginTop: 6,
    lineHeight: 22,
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
