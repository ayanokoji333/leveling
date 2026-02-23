import { CinematicBackground } from '@/components/CinematicBackground';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { ChevronLeft, Heart, Shield, Timer, Zap } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function DungeonScreen() {
    const router = useRouter();
    const [isActive, setIsActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
    const hp = useSharedValue(100);

    useEffect(() => {
        let interval: any;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const hpStyle = useAnimatedStyle(() => ({
        width: `${hp.value}%`,
        backgroundColor: hp.value < 30 ? '#FF0055' : Colors.dark.tint,
    }));

    const pulseStyle = useAnimatedStyle(() => ({
        transform: [{ scale: withRepeat(withSequence(withTiming(1.05), withTiming(1)), -1, true) }],
        opacity: isActive ? 1 : 0.5,
    }));

    return (
        <CinematicBackground variant="dungeon">
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft color={"#FFF" as any} size={24} />
                </TouchableOpacity>
                <ThemedText style={styles._headerTitle}>CODING DUNGEON</ThemedText>
                <View style={{ width: 24 }} />
            </View>

            {/* HP Bar */}
            <View style={styles.hpSection}>
                <View style={styles.hpHeader}>
                    <Heart color={"#FF0055" as any} size={16} fill="#FF0055" />
                    <ThemedText style={styles.hpLabel}>PLAYER HP</ThemedText>
                    <ThemedText style={styles.hpValue}>{Math.round(hp.value)}/100</ThemedText>
                </View>
                <View style={styles.hpContainer}>
                    <Animated.View style={[styles.hpFill, hpStyle]} />
                </View>
            </View>

            {/* Timer Circle */}
            <View style={styles.timerSection}>
                <Animated.View style={[styles.timerCircle, pulseStyle]}>
                    <BlurView intensity={20} style={styles.timerBlur}>
                        <Timer color={Colors.dark.tint as any} size={48} style={styles.timerIcon} />
                        <ThemedText style={styles.timeLeft}>{formatTime(timeLeft)}</ThemedText>
                        <ThemedText style={styles.timerSub}>DEEP WORK PHASE</ThemedText>
                    </BlurView>
                </Animated.View>
            </View>

            {/* Controls */}
            <View style={styles.controls}>
                <TouchableOpacity
                    style={[styles.mainButton, isActive && styles.activeButton]}
                    onPress={() => setIsActive(!isActive)}
                >
                    <ThemedText style={styles.buttonText}>
                        {isActive ? 'EXIT DUNGEON' : 'ENTER DUNGEON'}
                    </ThemedText>
                </TouchableOpacity>

                <View style={styles.partyContainer}>
                    <Shield color={"#A0A0A0" as any} size={20} />
                    <ThemedText style={styles.partyText}>PARTY: SOLO MODE ACTIVE</ThemedText>
                </View>
            </View>

            {/* System Warning */}
            <View style={styles.warningBox}>
                <Zap color={"#FF0055" as any} size={16} />
                <ThemedText style={styles.warningText}>
                    WARNING: CHECKING PHONE WILL CAUSE -10 HP
                </ThemedText>
            </View>
        </CinematicBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    backButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    _headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 4,
        color: '#FFF',
    },
    hpSection: {
        paddingHorizontal: 30,
        marginBottom: 60,
    },
    hpHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
    },
    hpLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
        color: '#A0A0A0',
    },
    hpValue: {
        marginLeft: 'auto',
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFF',
    },
    hpContainer: {
        height: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 6,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    hpFill: {
        height: '100%',
        borderRadius: 6,
    },
    timerSection: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 60,
    },
    timerCircle: {
        width: 280,
        height: 280,
        borderRadius: 140,
        borderWidth: 4,
        borderColor: 'rgba(0, 242, 255, 0.3)',
        overflow: 'hidden',
    },
    timerBlur: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timerIcon: {
        marginBottom: 10,
    },
    timeLeft: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#FFF',
    },
    timerSub: {
        fontSize: 12,
        letterSpacing: 2,
        color: Colors.dark.tint,
    },
    controls: {
        paddingHorizontal: 30,
        gap: 20,
    },
    mainButton: {
        height: 60,
        backgroundColor: Colors.dark.tint,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeButton: {
        backgroundColor: '#FF0055',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 2,
        color: '#000',
    },
    partyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    partyText: {
        fontSize: 12,
        color: '#A0A0A0',
        letterSpacing: 1,
    },
    warningBox: {
        position: 'absolute',
        bottom: 40,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(255, 0, 85, 0.1)',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 0, 85, 0.3)',
    },
    warningText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#FF0055',
    },
});
