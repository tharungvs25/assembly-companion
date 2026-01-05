import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function MRStatusScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.statusCard}>
        <Text style={styles.statusIcon}>🥽</Text>
        <Text style={styles.statusTitle}>MR Device Connected</Text>
        <Text style={styles.statusSubtitle}>All systems operational</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Device Information</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Battery Level:</Text>
          <Text style={styles.infoValue}>85%</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Connection:</Text>
          <Text style={styles.infoValue}>Strong</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tracking Quality:</Text>
          <Text style={styles.infoValue}>Excellent</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Last Calibration:</Text>
          <Text style={styles.infoValue}>2 hours ago</Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Session Statistics</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Total Sessions:</Text>
          <Text style={styles.infoValue}>12</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Completed Assemblies:</Text>
          <Text style={styles.infoValue}>8</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Average Duration:</Text>
          <Text style={styles.infoValue}>32 min</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  statusCard: {
    backgroundColor: '#22c55e',
    margin: 16,
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  statusIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statusSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  infoSection: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1f2e',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1f2e',
  },
});
