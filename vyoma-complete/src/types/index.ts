// ── SHARED TYPES ──────────────────────────────────────────────────

export interface GoFn {
  go: (id: string) => void;
}

export interface BtnProps {
  children: React.ReactNode;
  onClick?: () => void;
  v?: "primary" | "secondary" | "accent" | "highlight" | "ghost";
  s?: React.CSSProperties;
}

export interface LabelProps {
  children: React.ReactNode;
  center?: boolean;
  color?: string;
}

export interface StatProps {
  n: number;
  suf: string;
  lbl: string;
  trigger: boolean;
  color: string;
}

export interface Palette {
  primary: string;
  secondary: string;
  accent: string;
  highlight: string;
  bg: string;
  text: string;
  primaryT: string;
  secondaryT: string;
  accentT: string;
  highlightT: string;
  primaryG: string;
  secondaryG: string;
  accentG: string;
  highlightG: string;
  muted: string;
  border: string;
  card: string;
  footBg: string;
  footMid: string;
  footBdr: string;
  footTxt: string;
  footHov: string;
}
