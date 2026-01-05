import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function HelpScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Getting Started</Text>
        <Text style={styles.text}>
          1. Ensure your MR device is properly connected{'\n'}
          2. Select a product from the home screen{'\n'}
          3. Follow the step-by-step assembly instructions{'\n'}
          4. Complete each step before moving to the next
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Using MR Guidance</Text>
        <Text style={styles.text}>
          The MR Assembly Companion provides real-time visual guidance overlaid on your workspace. Follow the highlighted components and arrows to complete each assembly step accurately.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Navigation</Text>
        <Text style={styles.text}>
          • Use the Next/Previous buttons to navigate between steps{'\n'}
          • Check the progress bar to see your completion status{'\n'}
          • Access the Status screen to monitor your MR device{'\n'}
          • Visit Settings to customize your experience
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Troubleshooting</Text>
        <Text style={styles.text}>
          If you experience connection issues:{'\n'}
          1. Check your MR device battery level{'\n'}
          2. Restart the MR device{'\n'}
          3. Recalibrate tracking from Settings{'\n'}
          4. Ensure proper lighting conditions
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Support</Text>
        <Text style={styles.text}>
          For additional assistance, contact our support team at support@mrassembly.com
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1f2e',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
});
