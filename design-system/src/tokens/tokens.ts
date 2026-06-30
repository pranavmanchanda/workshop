export const colors = {
  // Blue
  blue50: "#e8f5ff",
  blue100: "#ceecff",
  blue400: "#40a0ff",
  blue500: "#036fe3",
  blue600: "#0059c8",
  blue700: "#0041ab",
  blue900: "#002a8e",

  // Green
  green50: "#eaf9e8",
  green100: "#cdf3c6",
  green500: "#008539",
  green600: "#006d23",
  green700: "#00550c",

  // Red / Negative
  red50: "#fff2f2",
  red100: "#ffe0e0",
  red500: "#bd002a",
  red600: "#990017",

  // Warning
  warning50: "#fff2e4",
  warning100: "#fde5c0",
  warning500: "#b78300",

  // Purple / Featured
  purple50: "#f7f2ff",
  purple100: "#ede3ff",
  purple400: "#8553e7",
  purple500: "#6c3ecf",
  purple600: "#5127b5",

  // Neutral
  neutral0: "#ffffff",
  neutral50: "#f7f9fa",
  neutral100: "#e7ebee",
  neutral200: "#cfd9e0",
  neutral300: "#aec1cc",
  neutral500: "#67728a",
  neutral600: "#5a657c",
  neutral700: "#414d63",
  neutral800: "#1b273a",
  neutral900: "#111b2b",

  // Focus rings
  focusDefault: "#98cbff",
  focusError: "#ffb1b2",

  // Avatar accent colors
  avatarTeal: "#007f9b",
  avatarOlive: "#747826",
  avatarOrange: "#cc4500",
  avatarStrawberry: "#ff4c95",
  avatarGold: "#b78300",
  avatarOrchid: "#ba33c6",
  avatarOcean: "#40a0ff",
  avatarPurple: "#8553e7",
} as const;

export const typography = {
  fontSans: "'Geist', system-ui, -apple-system, sans-serif",
  fontMono: "'Geist Mono', ui-monospace, monospace",

  // Font sizes
  textXs: "0.75rem",   // 12px
  textSm: "0.8125rem", // 13px
  textBase: "0.875rem",// 14px
  textMd: "1rem",      // 16px
  textLg: "1.25rem",   // 20px
  textXl: "1.5rem",    // 24px
  text2xl: "2.25rem",  // 36px
  text3xl: "3rem",     // 48px

  // Line heights
  leadingXs: "1rem",   // 16px
  leadingSm: "1.25rem",// 20px
  leadingBase: "1.25rem",
  leadingMd: "1.5rem", // 24px
  leadingLg: "2rem",   // 32px
  leadingXl: "2rem",
  leading2xl: "3rem",  // 48px
  leading3xl: "3.5rem",// 56px

  // Font weights
  weightRegular: "400",
  weightMedium: "500",
  weightSemibold: "600",
} as const;

export const spacing = {
  0: "0",
  1: "0.25rem",  // 4px
  2: "0.5rem",   // 8px
  3: "0.75rem",  // 12px
  4: "1rem",     // 16px
  5: "1.25rem",  // 20px
  6: "1.5rem",   // 24px
  8: "2rem",     // 32px
  10: "2.5rem",  // 40px
  12: "3rem",    // 48px
} as const;

export const borderRadius = {
  sm: "0.25rem",  // 4px
  md: "0.375rem", // 6px — button default
  lg: "0.5rem",   // 8px
  full: "9999px", // pill/avatar
} as const;

export const shadows = {
  default: "0px 6px 12px -2px rgba(25,37,50,0.10), 0px 3px 7px -3px rgba(25,37,50,0.10), 0px 0px 0px 1px rgba(25,37,50,0.10)",
  menu: "0px 8px 16px -8px rgba(25,37,50,0.20), 0px -6px 16px -6px rgba(25,37,50,0.03), 0px 0px 0px 1px rgba(25,37,50,0.10)",
  focusDefault: "0px 0px 0px 3px #98cbff",
  focusError: "0px 0px 0px 3px #ffb1b2",
} as const;

export const zIndex = {
  tooltip: 100,
  dropdown: 200,
  modal: 300,
} as const;
