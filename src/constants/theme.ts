/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#16A34A"; // Verd principal (light)
const tintColorDark = "#BBF7D0"; // Verd clar (dark)

export const Colors = {
  light: {
    // Base
    text: "#11181C",
    background: "#FFFFFF",
    tint: tintColorLight,
    icon: "#16A34A",

    // TabBar
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,

    // Secundaris (HIG Apple)
    backgroundSecondary: "#F2F2F7",
    backgroundTertiary: "#FFFFFF",
    textSecondary: "#3C3C4399",
    textTertiary: "#3C3C434D",
    separator: "#3C3C434A",

    // Estats transport
    onTimeBg: "#DCFCE7",
    onTimeText: "#166534",
    delayedBg: "#FEF3C7",
    delayedText: "#92400E",
    cancelledBg: "#FEE2E2",
    cancelledText: "#991B1B",
  },

  dark: {
    // Base
    text: "#ECEDEE",
    background: "#333333",
    tint: tintColorDark,
    icon: "#BBF7D0",

    // TabBar
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,

    // Secundaris (HIG Apple)
    backgroundSecondary: "#1C1C1E",
    backgroundTertiary: "#2C2C2E",
    textSecondary: "#EBEBF599",
    textTertiary: "#EBEBF54D",
    separator: "#54545899",

    // Estats transport
    onTimeBg: "#064E3B",
    onTimeText: "#A7F3D0",
    delayedBg: "#78350F",
    delayedText: "#FDE68A",
    cancelledBg: "#7F1D1D",
    cancelledText: "#FCA5A5",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
