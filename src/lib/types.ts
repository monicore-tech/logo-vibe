export type LayoutMode = 'stacked' | 'horizontal' | 'text-only';

export interface Palette {
  name: string;
  primaryIcon: string;
  mainText: string;
  tagline: string;
  canvasBackground: string;
}

export interface AppState {
  companyName: string;
  tagline: string;
  fontFamily: string;
  layoutMode: LayoutMode;
  palette: Palette;
  iconSvg?: string;
}
