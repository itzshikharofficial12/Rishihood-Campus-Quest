import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const DATA = [
  { id: '1', name: 'Alex Chen', coins: 150 },
  { id: '2', name: 'Sarah Johnson', coins: 140 },
  { id: '3', name: 'Mike Rodriguez', coins: 130 },
  { id: '4', name: 'Emma Wilson', coins: 120 },
  { id: '5', name: 'You', coins: 115 },
];

export default function LeaderboardScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.rank}>#{index + 1}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.points}>{item.coins} pts</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  sep: { height: 1, backgroundColor: '#f0f0f0' },
  rank: { width: 46, fontWeight: '800', color: '#111' },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: '#111' },
  points: { fontWeight: '800', color: '#0080ff' },
});
