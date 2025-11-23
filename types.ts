export enum UpgradeType {
  CLICK = 'CLICK',
  AUTO = 'AUTO',
  MULTIPLIER = 'MULTIPLIER'
}

export interface Upgrade {
  id: string;
  name: string;
  type: UpgradeType;
  baseCost: number;
  basePower: number; // e.g., +1 gold per click, or +5 gold per second
  costMultiplier: number;
  description: string;
  iconName: string;
}

export interface PlayerUpgradeState {
  [id: string]: number; // id -> quantity owned
}

export interface GameState {
  gold: number;
  totalLifetimeGold: number;
  startTime: number;
}

export interface FloatingText {
  id: number;
  x: number;
  y: number;
  value: string;
  createdAt: number;
}

export interface LoreEntry {
  title: string;
  text: string;
  unlockedAt: number;
}
