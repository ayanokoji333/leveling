import { Colors } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface Props {
    variant?: 'dashboard' | 'dungeon' | 'profile';
    children?: React.ReactNode;
}

export const CinematicBackground: React.FC<Props> = ({ variant = 'dashboard', children }) => {
    const glowOpacity = useSharedValue(0.3);

    React.useEffect(() => {
        glowOpacity.value = withRepeat(
            withSequence(
                withTiming(0.6, { duration: 3000 }),
                withTiming(0.3, { duration: 3000 })
            ),
            -1,
            true
        );
    }, []);

    const animatedGlow = useAnimatedStyle(() => ({
        opacity: glowOpacity.value,
    }));

    const getColors = (): [string, string, ...string[]] => {
        switch (variant) {
            case 'dungeon':
                return ['#000000', '#001A2A', '#000000'];
            case 'profile':
                return ['#0A0A0A', '#1A1A1A', '#0A0A0A'];
            default:
                return [Colors.dark.background || '#000', '#1A1A1A', Colors.dark.background || '#000'];
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient colors={getColors()} style={StyleSheet.absoluteFill} />

            {/* Cinematic Glow Layer 1 */}
            <Animated.View style={[styles.glow, animatedGlow]}>
                <LinearGradient
                    colors={['transparent', 'rgba(0, 242, 255, 0.1)', 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />
            </Animated.View>

            {/* Cinematic Glow Layer 2 (Spotlight) */}
            <View style={[styles.spotlight, {
                backgroundColor: variant === 'dungeon' ? 'rgba(0, 150, 255, 0.1)' : 'rgba(0, 242, 255, 0.05)'
            }]} />

            {/* Content Overlay */}
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    glow: {
        position: 'absolute',
        top: -height * 0.5,
        left: -width * 0.5,
        width: width * 2,
        height: height * 2,
    },
    spotlight: {
        position: 'absolute',
        top: height * 0.2,
        left: width * 0.1,
        width: width * 0.8,
        height: width * 0.8,
        borderRadius: width * 0.4,
        transform: [{ scaleY: 2 }],
    },
});
