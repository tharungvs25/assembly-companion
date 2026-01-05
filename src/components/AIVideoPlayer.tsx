import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';

interface AIVideoPlayerProps {
  videoUrl: string | number; // Allow both URI string and local require() number
  stepNumber: number;
  onComplete?: () => void;
}

export const AIVideoPlayer: React.FC<AIVideoPlayerProps> = ({
  videoUrl,
  stepNumber,
  onComplete,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAIHints, setShowAIHints] = useState(true);
  const videoRef = useRef<Video>(null);

  const handlePlayPause = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleReplay = async () => {
    if (videoRef.current) {
      await videoRef.current.replayAsync();
      setIsPlaying(true);
    }
  };

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
      // Check if video finished
      if (status.didJustFinish && onComplete) {
        onComplete();
      }
    }
  };

  // AI-generated hints based on step number
  const getAIHint = () => {
    const hints: { [key: number]: string } = {
      1: '🤖 AI Tip: Watch carefully for the proper tool placement at 0:15',
      2: '🤖 AI Tip: Pay attention to the alignment marks shown at 0:22',
      3: '🤖 AI Tip: Notice the torque sequence demonstrated at 0:30',
    };
    return hints[stepNumber] || '🤖 AI Tip: Follow the video instructions carefully';
  };

  return (
    <View style={styles.container}>
      {/* AI Hint Banner */}
      {showAIHints && (
        <View style={styles.aiHintContainer}>
          <Text style={styles.aiHintText}>{getAIHint()}</Text>
          <TouchableOpacity onPress={() => setShowAIHints(false)}>
            <Text style={styles.closeHint}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Video Player */}
      <View style={styles.videoWrapper}>
        <Video
          ref={videoRef}
          source={typeof videoUrl === 'string' ? { uri: videoUrl } : videoUrl}
          style={styles.video}
          useNativeControls
          resizeMode={ResizeMode.CONTAIN}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
        />
      </View>

      {/* Control Buttons */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={handlePlayPause}>
          <Text style={styles.controlButtonText}>
            {isPlaying ? '⏸️ Pause' : '▶️ Play'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={handleReplay}>
          <Text style={styles.controlButtonText}>🔄 Replay</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setShowAIHints(!showAIHints)}
        >
          <Text style={styles.controlButtonText}>
            {showAIHints ? '🤖 Hide Hints' : '🤖 Show Hints'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* AI Analysis Section */}
      <View style={styles.aiAnalysis}>
        <Text style={styles.aiAnalysisTitle}>🎯 AI Guidance</Text>
        <Text style={styles.aiAnalysisText}>
          • Video demonstrates proper technique{'\n'}
          • Estimated completion: 2-3 minutes{'\n'}
          • Difficulty: Moderate{'\n'}
          • Common mistakes to avoid highlighted
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  aiHintContainer: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  aiHintText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  closeHint: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    paddingLeft: 12,
  },
  videoWrapper: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: 220,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 8,
  },
  controlButton: {
    flex: 1,
    backgroundColor: '#22c55e',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  controlButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  aiAnalysis: {
    backgroundColor: '#f0f9ff',
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  aiAnalysisTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1f2e',
    marginBottom: 8,
  },
  aiAnalysisText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
});
