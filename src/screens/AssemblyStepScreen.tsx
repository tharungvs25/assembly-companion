import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { AIVideoPlayer } from '../components/AIVideoPlayer';

type AssemblyStepScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AssemblyStep'
>;

type AssemblyStepScreenRouteProp = RouteProp<RootStackParamList, 'AssemblyStep'>;

interface Props {
  navigation: AssemblyStepScreenNavigationProp;
  route: AssemblyStepScreenRouteProp;
}

export default function AssemblyStepScreen({ navigation, route }: Props) {
  const { productId } = route.params;
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 24;

  // Sample video URL - replace with your actual video URLs
  const getVideoUrl = (step: number) => {
    // Using a sample video URL from Expo's examples
    // Replace these with your actual assembly tutorial videos
    return 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4';
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      navigation.navigate('Completion');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.productTitle}>
          {productId === 'engine' ? 'Gear Block' : productId.toUpperCase()}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${(currentStep / totalSteps) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.stepCounter}>
          Step {currentStep} of {totalSteps}
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.stepCard}>
          <Text style={styles.stepTitle}>Step {currentStep}</Text>
          
          {/* AI-Powered Video Tutorial */}
          <AIVideoPlayer
            videoUrl={getVideoUrl(currentStep)}
            stepNumber={currentStep}
            onComplete={() => {
              // Optional: Auto-advance to next step when video completes
            }}
          />

          <Text style={styles.stepDescription}>
            {currentStep === 1
              ? 'Prepare the work area and gather all necessary tools and components.'
              : `Follow the assembly instructions for step ${currentStep}. Ensure all parts are properly aligned and secured.`}
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>⚠️ Safety Note</Text>
            <Text style={styles.infoText}>
              Always wear appropriate safety equipment and follow safety guidelines.
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>🔧 Required Tools</Text>
            <Text style={styles.infoText}>
              Torque wrench, socket set, assembly lubricant
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.navigation}>
        <TouchableOpacity
          style={[styles.navBtn, currentStep === 1 && styles.navBtnDisabled]}
          onPress={handlePrevious}
          disabled={currentStep === 1}
        >
          <Text style={styles.navBtnText}>← Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtnPrimary} onPress={handleNext}>
          <Text style={styles.navBtnPrimaryText}>
            {currentStep === totalSteps ? 'Complete' : 'Next →'}
          </Text>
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
  },
  productTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22c55e',
  },
  stepCounter: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  stepCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1f2e',
    marginBottom: 12,
  },
  stepDescription: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1f2e',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  navigation: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 12,
  },
  navBtn: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  navBtnDisabled: {
    opacity: 0.5,
  },
  navBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1f2e',
  },
  navBtnPrimary: {
    flex: 1,
    padding: 16,
    backgroundColor: '#22c55e',
    borderRadius: 8,
    alignItems: 'center',
  },
  navBtnPrimaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
