import { CinematicBackground } from '@/components/CinematicBackground';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Activity, Brain, Code, Music, Sword, Zap } from 'lucide-react-native';
import React from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const SkillOrb = ({ icon: Icon, label, color, delay = 0 }: any) => {
  const translateY = useSharedValue(0);
  const rotateValue = useSharedValue(0);

  React.useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(-15, { duration: 2500 + delay }),
        withTiming(15, { duration: 2500 + delay })
      ),
      -1,
      true
    );
    rotateValue.value = withRepeat(
      withTiming(360, { duration: 10000 + delay }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  }));

  return (
    <View style={styles.orbContainer}>
      <Animated.View style={[styles.orb, { borderColor: color }, animatedStyle, glowStyle]}>
        <BlurView intensity={30} style={styles.blurOrb}>
          <Icon color={color as any} size={32} />
        </BlurView>
      </Animated.View>
      <ThemedText style={[styles.orbLabel, { color }]}>{label}</ThemedText>
    </View>
  );
};

const StatBar = ({ label, value, color }: any) => {
  return (
    <View style={styles.statRow}>
      <ThemedText style={styles.statLabel}>{label}</ThemedText>
      <View style={styles.statBackground}>
        <View style={[styles.statFill, { width: `${value}%`, backgroundColor: color }]} />
        <View style={[styles.statGlow, { width: `${value}%`, backgroundColor: color, opacity: 0.5 }]} />
      </View>
      <ThemedText style={[styles.statValue, { color }]}>{value}</ThemedText>
    </View>
  );
};

export default function HomeScreen() {
  const router = useRouter();
  return (
    <CinematicBackground variant="dashboard">
      {/* Anti-Gravity Space */}
      <View style={styles.orbSpace}>
        <SkillOrb icon={Code} label="SCHOLAR" color={Colors.dark.tint} delay={0} />
        <SkillOrb icon={Sword} label="MONK" color="#FF0055" delay={500} />
        <SkillOrb icon={Music} label="MUSE" color="#BB00FF" delay={1000} />
      </View>

      {/* Holographic Stats Panel */}
      <BlurView intensity={60} style={styles.statsPanel}>
        <View style={styles.panelHeader}>
          <ThemedText type="subtitle" style={styles.panelTitle}>HOLOGRAPHIC STATUS</ThemedText>
          <View style={styles.statusBadge}>
            <Zap color={Colors.dark.tint as any} size={16} />
            <ThemedText style={styles.statusText}>LEVEL UP READY</ThemedText>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <StatBar label="STR" value={85} color="#FF3D00" />
          <StatBar label="INT" value={92} color={Colors.dark.tint} />
          <StatBar label="AGI" value={78} color="#00E676" />
        </View>

        <View style={styles.perksContainer}>
          <View style={styles.perk}>
            <Brain color={"#A0A0A0" as any} size={18} />
            <ThemedText style={styles.perkText}>Deep Work: 4.2h</ThemedText>
          </View>
          <View style={styles.perk}>
            <Activity color={"#A0A0A0" as any} size={18} />
            <ThemedText style={styles.perkText}>Daily XP: +1,250</ThemedText>
          </View>
        </View>

        <TouchableOpacity
          style={styles.dungeonButton}
          onPress={() => router.push('/dungeon')}
        >
          <LinearGradient
            colors={[Colors.dark.tint, '#00AABB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.dungeonGradient}
          >
            <Sword color={"#000" as any} size={20} />
            <ThemedText style={styles.dungeonButtonText}>ENTER DUNGEON</ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </BlurView>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  // ... existing styles ...
  dungeonButton: {
    marginTop: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  dungeonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 10,
  },
  dungeonButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  orbSpace: {
    height: height * 0.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 60,
  },
  orbContainer: {
    alignItems: 'center',
    gap: 12,
  },
  orb: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurOrb: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  orbLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  statsPanel: {
    marginHorizontal: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 255, 0.3)',
    padding: 24,
    overflow: 'hidden',
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  panelTitle: {
    letterSpacing: 1,
    color: '#FFF',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 242, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#00F2FF',
  },
  statsGrid: {
    gap: 16,
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statLabel: {
    width: 40,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#A0A0A0',
  },
  statBackground: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  statFill: {
    height: '100%',
    borderRadius: 4,
  },
  statGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 4,
  },
  statValue: {
    width: 30,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  perksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 16,
  },
  perk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  perkText: {
    fontSize: 12,
    color: '#A0A0A0',
  },
});
