import { CinematicBackground } from '@/components/CinematicBackground';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Github, GraduationCap, Trophy } from 'lucide-react-native';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');

const MasteryBar = ({ label, detail, progress, color }: any) => {
  return (
    <View style={styles.masterySection}>
      <View style={styles.masteryHeader}>
        <ThemedText style={styles.masteryLabel}>{label}</ThemedText>
        <ThemedText style={styles.masteryDetail}>{detail}</ThemedText>
      </View>
      <View style={styles.statBackground}>
        <LinearGradient
          colors={[color, color + 'CC']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.statFill, { width: `${progress}%` }]}
        />
        <View style={[styles.statGlow, { width: `${progress}%`, backgroundColor: color, opacity: 0.3 }]} />
      </View>
      <View style={styles.masteryFooter}>
        <ThemedText style={styles.masteryProgress}>{progress}% MASTERY</ThemedText>
        <ThemedText style={styles.masteryLevel}>LVL. {Math.floor(progress / 10)}</ThemedText>
      </View>
    </View>
  );
};

export default function ProfileScreen() {
  return (
    <CinematicBackground variant="profile">
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <LinearGradient colors={[Colors.dark.tint, '#00AABB']} style={styles.avatarBorder} />
            <View style={styles.avatar}>
              <ThemedText style={styles.avatarInitial}>S</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.userName}>SUNG JIN-WOO</ThemedText>
          <ThemedText style={styles.userClass}>CLASS: THE SHADOW MONARCH</ThemedText>
        </View>

        {/* Competency Credits Bar */}
        <BlurView intensity={40} style={styles.section}>
          <View style={styles.sectionHeader}>
            <GraduationCap color={Colors.dark.tint as any} size={20} />
            <ThemedText style={styles.sectionTitle}>CREDITS & MASTERY</ThemedText>
          </View>

          <View style={styles.educationCard}>
            <ThemedText style={styles.schoolName}>COMPUTER SCIENCE</ThemedText>
            <ThemedText style={styles.schoolDetail}>3/4 YEARS COMPLETED @ STATE UNIVERSITY</ThemedText>

            <View style={styles.creditsContainer}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.creditNode,
                    i <= 6 ? { backgroundColor: Colors.dark.tint } : { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                  ]}
                />
              ))}
            </View>
            <ThemedText style={styles.creditsText}>75% TOWARDS FULL COMPETENCY</ThemedText>
          </View>
        </BlurView>

        {/* Skill Mastery */}
        <View style={styles.skillsSection}>
          <ThemedText style={styles._sectionLabel}>SKILL SPECIALIZATIONS</ThemedText>

          <MasteryBar
            label="SYSTEM ARCHITECTURE"
            detail="TYPESCRIPT / NESTJS"
            progress={92}
            color={Colors.dark.tint}
          />

          <MasteryBar
            label="MARTIAL ARTS"
            detail="BRAZILIAN JIU-JITSU"
            progress={65}
            color="#FF0055"
          />

          <MasteryBar
            label="THEORETICAL PHYSICS"
            detail="QUANTUM MECHANICS"
            progress={42}
            color="#FFD700"
          />
        </View>

        {/* Achievements Section */}
        <View style={styles.achievements}>
          <BlurView intensity={20} style={styles.achievementCard}>
            <Trophy color={"#FFD700" as any} size={24} />
            <ThemedText style={styles.achievementText}>TOP 1% RUNNER (STRAVA)</ThemedText>
          </BlurView>
          <BlurView intensity={20} style={styles.achievementCard}>
            <Github color={"#FFF" as any} size={24} />
            <ThemedText style={styles.achievementText}>1,200+ COMMITS IN 2024</ThemedText>
          </BlurView>
        </View>

      </ScrollView>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 50,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#0A0A0A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#FFF',
    marginBottom: 4,
  },
  userClass: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.dark.tint,
    letterSpacing: 1,
  },
  section: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    overflow: 'hidden',
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#FFF',
  },
  educationCard: {
    gap: 10,
  },
  schoolName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.dark.tint,
  },
  schoolDetail: {
    fontSize: 12,
    color: '#A0A0A0',
  },
  creditsContainer: {
    flexDirection: 'row',
    gap: 6,
    marginVertical: 10,
  },
  creditNode: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  creditsText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#A0A0A0',
    textAlign: 'center',
  },
  _sectionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#555',
    marginBottom: 20,
  },
  masterySection: {
    marginBottom: 24,
  },
  masteryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  masteryLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFF',
  },
  masteryDetail: {
    fontSize: 10,
    color: '#777',
  },
  statBackground: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 3,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 8,
  },
  statFill: {
    height: '100%',
    borderRadius: 3,
  },
  statGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 3,
  },
  masteryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  masteryProgress: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#555',
  },
  masteryLevel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFF',
  },
  achievements: {
    gap: 12,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    overflow: 'hidden',
  },
  achievementText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#A0A0A0',
  },
  skillsSection: {
    marginBottom: 30,
  },
});
