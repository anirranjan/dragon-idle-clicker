import { Upgrade, UpgradeType } from './types';
import { Flame, Pickaxe, Users, Scroll, Zap, Crown, Castle, Shield, Sword } from 'lucide-react';

export const UPGRADES: Upgrade[] = [
  {
    id: 'claws',
    name: 'Sharpened Claws',
    type: UpgradeType.CLICK,
    baseCost: 15,
    basePower: 1,
    costMultiplier: 1.5,
    description: 'Increases gold generated per click by 1.',
    iconName: 'Sword'
  },
  {
    id: 'kobold',
    name: 'Kobold Minion',
    type: UpgradeType.AUTO,
    baseCost: 50,
    basePower: 2,
    costMultiplier: 1.2,
    description: 'A weak minion that steals 2 gold/sec for you.',
    iconName: 'Users'
  },
  {
    id: 'breath',
    name: 'Ember Breath',
    type: UpgradeType.CLICK,
    baseCost: 250,
    basePower: 5,
    costMultiplier: 1.6,
    description: 'Small bursts of fire. +5 gold per click.',
    iconName: 'Flame'
  },
  {
    id: 'vent',
    name: 'Lava Vent',
    type: UpgradeType.AUTO,
    baseCost: 1000,
    basePower: 15,
    costMultiplier: 1.3,
    description: 'Natural heat source generates 15 gold/sec.',
    iconName: 'Zap'
  },
  {
    id: 'cultist',
    name: 'Dragon Cultist',
    type: UpgradeType.AUTO,
    baseCost: 5000,
    basePower: 50,
    costMultiplier: 1.4,
    description: 'Devoted followers bring 50 gold/sec.',
    iconName: 'Scroll'
  },
  {
    id: 'hoard',
    name: 'Hoard Interest',
    type: UpgradeType.MULTIPLIER,
    baseCost: 10000,
    basePower: 0.1, // 10% bonus
    costMultiplier: 2.0,
    description: 'Smart investing. Global production +10%.',
    iconName: 'Crown'
  },
  {
    id: 'magma_wyrm',
    name: 'Magma Wyrm',
    type: UpgradeType.AUTO,
    baseCost: 50000,
    basePower: 250,
    costMultiplier: 1.5,
    description: 'A construct of pure lava. +250 gold/sec.',
    iconName: 'Shield'
  },
  {
    id: 'kingdom',
    name: 'Vassal Kingdom',
    type: UpgradeType.AUTO,
    baseCost: 250000,
    basePower: 1500,
    costMultiplier: 1.6,
    description: 'An entire kingdom pays tribute. +1500 gold/sec.',
    iconName: 'Castle'
  }
];

export const INITIAL_GAME_STATE = {
  gold: 0,
  totalLifetimeGold: 0,
  startTime: Date.now(),
};
