import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { RootTabParamList } from '../navigation/TabNavigatior';

import { getFilms, Film } from '../api/data';
import SongCard from '../components/SongCard';

type Props = CompositeScreenProps<
  BottomTabScreenProps<RootTabParamList, 'Songs'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function SongListScreen({ navigation }: Props) {
  const [data, setData] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setError(null);
      const songs = await getFilms();
      songs.sort((a, b) => Number(b.rt_score) - Number(a.rt_score));
      setData(songs);
    } catch (e: any) {
      setError(e.message || 'Failed to load songs');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.muted}>Loading songs…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error}</Text>
        <Text style={styles.muted}>Pull down to retry.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.listBackground}
      contentContainerStyle={{ paddingVertical: 8 }}
      data={data}
      keyExtractor={item => item.id}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      renderItem={({ item }) => (
        <SongCard
          song={item}
          onPress={() =>
            navigation.navigate('SongDetail', {
              id: item.id,
              title: item.title,
            })
          }
        />
      )}
      ListHeaderComponent={<Text style={styles.header}>Hot Electro Songs</Text>}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f4f4f4',
  },
  muted: { color: '#6B7280', marginTop: 8 },
  error: { color: '#ef4444', fontWeight: '600' },
  listBackground: { backgroundColor: '#f4f4f4' },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
});
