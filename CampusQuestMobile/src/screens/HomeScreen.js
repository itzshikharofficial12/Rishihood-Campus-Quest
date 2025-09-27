import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';

export default function HomeScreen({ navigation }) {
  const topPlayers = [
    { id: '1', name: 'Alex', points: 150 },
    { id: '2', name: 'Sarah', points: 140 },
    { id: '3', name: 'Mike', points: 130 },
  ];

  const activity = [
    { id: 'a1', text: 'Aarav unlocked Library Quest' },
    { id: 'a2', text: 'Meera earned 50 coins at Mess Challenge' },
    { id: 'a3', text: 'Riya achieved 2-day streak' },
  ];

  const categories = [
    { id: 'library', label: 'Library', emoji: '📚' },
    { id: 'mess', label: 'Mess', emoji: '🍴' },
    { id: 'atrium', label: 'Atrium', emoji: '🏛️' },
    { id: 'arena', label: 'Learners Arena', emoji: '🎯' },
    { id: 'chai', label: 'Chai Adda', emoji: '☕' },
  ];

  const events = [
    { id: 'e1', date: 'Oct 05', title: 'Tech Talk at Atrium' },
    { id: 'e2', date: 'Oct 12', title: 'Library Trivia Night' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Welcome Banner */}
      <View style={styles.card}>
        <View style={styles.bannerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Hey Shikhar,</Text>
            <Text style={styles.bannerSubtitle}>ready for your next campus quest?</Text>
          </View>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1598550880863-5d0b5a5c84fa?q=80&w=400&auto=format&fit=crop' }}
            style={styles.mascot}
          />
        </View>
        <TouchableOpacity
          style={styles.cta}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('CampusMap')}
        >
          <Text style={styles.ctaText}>Start Quest</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Stats / Progress */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Quick Stats</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Coins</Text>
            <Text style={styles.statValue}>💰 120</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Level</Text>
            <Text style={styles.statValue}>3/10</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '30%' }]} />
            </View>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Rank</Text>
            <Text style={styles.statValue}>#5</Text>
          </View>
        </View>
      </View>

      {/* Daily Challenge */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Daily Challenge</Text>
        <Text style={styles.paragraph}>Trivia of the day: Which campus spot is known for quiet study and vast resources?</Text>
        <TouchableOpacity
          style={[styles.button, styles.primaryBtn]}
          onPress={() => navigation.navigate('Quiz', { spot: 'Daily Challenge' })}
        >
          <Text style={styles.buttonText}>Play Now</Text>
        </TouchableOpacity>
      </View>

      {/* Leaderboard Snapshot */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Leaderboard Snapshot</Text>
        {topPlayers.map((p, idx) => (
          <View key={p.id} style={styles.rowBetween}>
            <Text style={styles.leaderItem}>{idx + 1}. {p.name}</Text>
            <Text style={styles.leaderPoints}>{p.points} pts</Text>
          </View>
        ))}
        <TouchableOpacity
          style={[styles.button, styles.secondaryBtn]}
          onPress={() => navigation.navigate('Leaderboard')}
        >
          <Text style={styles.buttonText}>View Full Leaderboard</Text>
        </TouchableOpacity>
      </View>

      {/* Streaks & Badges */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Streaks & Badges</Text>
        <Text style={styles.paragraph}>🔥 3-day streak</Text>
        <View style={styles.badgesRow}>
          <View style={styles.badge}><Text style={styles.badgeText}>Library Explorer</Text></View>
          <View style={styles.badge}><Text style={styles.badgeText}>Quiz Master</Text></View>
        </View>
      </View>

      {/* Recent Activity Feed */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {activity.map((a) => (
          <Text key={a.id} style={styles.paragraph}>• {a.text}</Text>
        ))}
      </View>

      {/* Quest Categories */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Quest Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={styles.categoryCard}
              onPress={() => navigation.navigate('Location', { name: c.label })}
            >
              <Text style={styles.categoryEmoji}>{c.emoji}</Text>
              <Text style={styles.categoryLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Trivia of the Day */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Trivia of the Day</Text>
        <Text style={styles.paragraph}>Did you know… the library houses over 100,000 books and digital resources?</Text>
      </View>

      {/* Upcoming Campus Events */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        {events.map((e) => (
          <View key={e.id} style={styles.rowBetween}>
            <Text style={styles.eventDate}>{e.date}</Text>
            <Text style={styles.paragraph}>{e.title}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  bannerRow: { flexDirection: 'row', alignItems: 'center' },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: '#111' },
  bannerSubtitle: { fontSize: 14, color: '#444' },
  mascot: { width: 72, height: 72, borderRadius: 36, marginLeft: 12 },
  cta: {
    backgroundColor: '#0080ff',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 12,
    alignItems: 'center',
  },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 8 },
  paragraph: { fontSize: 14, color: '#444', marginBottom: 6 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { flex: 1, marginRight: 8 },
  statLabel: { fontSize: 12, color: '#666' },
  statValue: { fontSize: 16, fontWeight: '800', color: '#111', marginTop: 4 },
  progressBar: { height: 8, backgroundColor: '#eee', borderRadius: 8, marginTop: 8, overflow: 'hidden' },
  progressFill: { height: 8, backgroundColor: '#00c2ff' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  leaderItem: { fontSize: 14, fontWeight: '700', color: '#111' },
  leaderPoints: { fontSize: 14, fontWeight: '700', color: '#00a8ff' },
  button: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, marginTop: 12, alignItems: 'center' },
  primaryBtn: { backgroundColor: '#00a8ff' },
  secondaryBtn: { backgroundColor: '#111', },
  buttonText: { color: '#fff', fontWeight: '800' },
  badgesRow: { flexDirection: 'row', marginTop: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: '#f5f5f5', marginRight: 8 },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#333' },
  categoryCard: { width: 120, height: 90, borderRadius: 12, backgroundColor: '#f7fbff', borderWidth: 1, borderColor: '#e6f2ff', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  categoryEmoji: { fontSize: 22, marginBottom: 6 },
  categoryLabel: { fontSize: 13, fontWeight: '700', color: '#111' },
  eventDate: { fontSize: 12, color: '#888', width: 64 },
});
