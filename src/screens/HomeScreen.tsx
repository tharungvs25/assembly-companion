import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Product } from '../types';
import { ProductCard } from '../components/ProductCard';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const products: Product[] = [
  {
    id: 'engine',
    name: 'Gear Block',
    description: 'Complete assembly guide for gear block with precision gears and alignment components',
    icon: '⚙️',
    steps: 24,
    estimatedTime: '45 min',
  },
  {
    id: 'gearbox',
    name: '6-Speed Gearbox',
    description: 'Manual transmission gearbox assembly with synchronizers and shift mechanism',
    icon: '🔧',
    steps: 18,
    estimatedTime: '30 min',
  },
  {
    id: 'pump',
    name: 'Hydraulic Pump',
    description: 'Industrial hydraulic pump assembly with seals and pressure components',
    icon: '💧',
    steps: 12,
    estimatedTime: '20 min',
  },
  {
    id: 'motor',
    name: 'Electric Motor',
    description: 'Three-phase induction motor assembly with rotor and stator alignment',
    icon: '⚡',
    steps: 15,
    estimatedTime: '25 min',
  },
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MR Assembly</Text>
        <Text style={styles.subtitle}>Guidance System</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🥽 MR Connected</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionTitle}>Available Products</Text>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={() => navigation.navigate('AssemblyStep', { productId: product.id })}
          />
        ))}
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('MRStatus')}
        >
          <Text style={styles.navButtonText}>📊 Status</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Help')}
        >
          <Text style={styles.navButtonText}>❓ Help</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.navButtonText}>⚙️ Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a1f2e',
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#22c55e',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1f2e',
    marginTop: 20,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingVertical: 12,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navButtonText: {
    fontSize: 14,
    color: '#1a1f2e',
  },
});
