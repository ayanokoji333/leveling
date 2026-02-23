/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const neonCyan = '#00F2FF';
const obsidian = '#0A0A0A';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#ECF0F1',
    tint: neonCyan,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: neonCyan,
    card: '#FFFFFF',
    border: '#D1D5DB',
  },
  dark: {
    text: '#FFFFFF',
    background: obsidian,
    tint: neonCyan,
    icon: '#A0A0A0',
    tabIconDefault: '#A0A0A0',
    tabIconSelected: neonCyan,
    card: '#1A1A1A',
    border: '#333333',
    glow: neonCyan,
    glass: 'rgba(255, 255, 255, 0.1)',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
