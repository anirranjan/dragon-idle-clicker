import React from 'react';
import { Upgrade, UpgradeType } from '../types';
import * as Icons from 'lucide-react';

interface UpgradeCardProps {
  upgrade: Upgrade;
  quantity: number;
  canAfford: boolean;
  onBuy: (id: string) => void;
}

const UpgradeCard: React.FC<UpgradeCardProps> = ({ upgrade, quantity, canAfford, onBuy }) => {
  const currentCost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, quantity));
  
  // Dynamic Icon Loading
  const IconComponent = (Icons as any)[upgrade.iconName] || Icons.HelpCircle;

  return (
    <div 
      className={`
        relative p-4 rounded-xl border-2 transition-all duration-200 select-none
        ${canAfford 
          ? 'bg-slate-800 border-slate-600 hover:border-yellow-500 hover:bg-slate-700 cursor-pointer active:scale-95' 
          : 'bg-slate-900 border-slate-800 opacity-60 cursor-not-allowed'}
      `}
      onClick={() => canAfford && onBuy(upgrade.id)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${canAfford ? 'bg-indigo-900 text-yellow-400' : 'bg-slate-800 text-slate-500'}`}>
            <IconComponent size={24} />
          </div>
          <div>
            <h4 className="font-bold text-slate-200">{upgrade.name}</h4>
            <div className="text-xs text-slate-400">{upgrade.description}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-cinzel font-bold text-slate-500">
            {quantity}
          </div>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-between">
        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
            {upgrade.type === UpgradeType.CLICK ? 'Click Dmg' : upgrade.type === UpgradeType.AUTO ? 'DPS' : 'Buff'}
        </div>
        <div className={`font-bold flex items-center gap-1 ${canAfford ? 'text-yellow-400' : 'text-red-400'}`}>
          <span>{currentCost.toLocaleString()}</span>
          <Icons.Coins size={14} />
        </div>
      </div>
    </div>
  );
};

export default UpgradeCard;
