import { Palette, LayoutMode } from './types';

export const PALETTES: Palette[] = [
  {
    name: "Corporate Tech",
    primaryIcon: "#0052CC",
    mainText: "#172B4D",
    tagline: "#5E6C84",
    canvasBackground: "#FFFFFF",
  },
  {
    name: "Eco Wellness",
    primaryIcon: "#1B4332",
    mainText: "#2D6A4F",
    tagline: "#52B788",
    canvasBackground: "#F4F9F5",
  },
  {
    name: "Premium Luxury",
    primaryIcon: "#D4AF37",
    mainText: "#111111",
    tagline: "#444444",
    canvasBackground: "#FAFAFA",
  },
  {
    name: "Vibrant Creative",
    primaryIcon: "#FF6B6B",
    mainText: "#4D96FF",
    tagline: "#6BCB77",
    canvasBackground: "#FFFDF9",
  },
];

export const FONTS = [
  "Montserrat",
  "Inter",
  "Playfair Display",
  "Oswald",
  "Cinzel",
  "Poppins",
];

export const LAYOUTS: { label: string; value: LayoutMode }[] = [
  { label: 'Stacked', value: 'stacked' },
  { label: 'Horizontal', value: 'horizontal' },
  { label: 'Text Only', value: 'text-only' },
];
