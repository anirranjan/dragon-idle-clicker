import React, { useState, useEffect, useCallback, useMemo } from 'react';
import DragonDisplay from './components/DragonDisplay';
import UpgradeCard from './components/UpgradeCard';
import LoreModal from './components/LoreModal';
import { UPGRADES, INITIAL_GAME_STATE } from './constants';
import { PlayerUpgradeState, UpgradeType, LoreEntry } from './types';
import { generateDragonLore } from './services/geminiService';
import { Coins, Flame, Activity, Book } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [gold, setGold] = useState(INITIAL_GAME_STATE.gold);
  const [totalLifetimeGold, setTotalLifetimeGold] = useState(INITIAL_GAME_STATE.totalLifetimeGold);
  const [upgrades, setUpgrades] = useState<PlayerUpgradeState>({});
  
  // Lore State
  const [loreHistory, setLoreHistory] = useState<LoreEntry[]>([]);
  const [showLore, setShowLore] = useState(false);
  const [isGeneratingLore, setIsGeneratingLore] = useState(false);
  const [lastLoreTrigger, setLastLoreTrigger] = useState(0);

  // --- Computed Stats ---
  const { clickDamage, autoDamage, globalMultiplier } = useMemo(() => {
    let clickBase = 1;
    let autoBase = 0;
    let multiplier = 1;

    // Calculate base values from upgrades
    UPGRADES.forEach(u => {
      const qty = upgrades[u.id] || 0;
      if (qty > 0) {
        if (u.type === UpgradeType.CLICK) {
          clickBase += u.basePower * qty;
        } else if (u.type === UpgradeType.AUTO) {
          autoBase += u.basePower * qty;
        } else if (u.type === UpgradeType.MULTIPLIER) {
          multiplier += u.basePower * qty; // Additive multiplier logic for simplicity: 1 + 0.1 + 0.1...
        }
      }
    });

    return {
      clickDamage: Math.floor(clickBase * multiplier),
      autoDamage: Math.floor(autoBase * multiplier),
      globalMultiplier: multiplier
    };
  }, [upgrades]);

  // --- Game Loop (Auto Gold) ---
  useEffect(() => {
    if (autoDamage === 0) return;

    const interval = setInterval(() => {
      const tickAmount = autoDamage / 10; // 10 ticks per second
      setGold(g => g + tickAmount);
      setTotalLifetimeGold(total => total + tickAmount);
    }, 100);

    return () => clearInterval(interval);
  }, [autoDamage]);

  // --- Lore Generation Logic ---
  // Trigger lore every time total gold crosses a power of 10 threshold (100, 1000, 10000...) 
  // OR when a specific tier of upgrade is first bought (handled in buyUpgrade)
  useEffect(() => {
    // Simple throttle: don't generate if one was made in last 10 seconds
    if (isGeneratingLore || Date.now() - lastLoreTrigger < 10000) return;

    const milestones = [100, 500, 1000, 5000, 10000, 50000, 100000, 1000000];
    const hitMilestone = milestones.find(m => totalLifetimeGold >= m && totalLifetimeGold < m * 1.1); // Small window check is tricky in idle games
    
    // Better logic: Store 'highestMilestoneReached' in state, if current > highest, trigger. 
    // For now, let's keep it simple and just rely on manual triggers or upgrade triggers to avoid complexity.
  }, [totalLifetimeGold]);

  const triggerLore = async (reason: string) => {
    setIsGeneratingLore(true);
    setLastLoreTrigger(Date.now());
    
    const entry = await generateDragonLore(totalLifetimeGold, clickDamage, autoDamage, reason);
    
    if (entry) {
      setLoreHistory(prev => [...prev, {
        title: entry.title,
        text: entry.text,
        unlockedAt: Date.now()
      }]);
      // Optional: pop up a toast or notification
    }
    setIsGeneratingLore(false);
  };

  // --- Handlers ---
  const handleDragonClick = useCallback(() => {
    setGold(g => g + clickDamage);
    setTotalLifetimeGold(total => total + clickDamage);
  }, [clickDamage]);

  const buyUpgrade = (upgradeId: string) => {
    const upgrade = UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return;

    const currentQty = upgrades[upgradeId] || 0;
    const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentQty));

    if (gold >= cost) {
      setGold(g => g - cost);
      setUpgrades(prev => ({
        ...prev,
        [upgradeId]: currentQty + 1
      }));

      // Trigger lore on first purchase of any upgrade
      if (currentQty === 0) {
        triggerLore(`First ${upgrade.name}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row overflow-hidden">
      
      {/* Left Panel: Dragon & Stats */}
      <div className="flex-1 p-6 flex flex-col items-center justify-center relative bg-gradient-to-b from-slate-900 to-dragon-dark border-r border-slate-800">
        
        {/* Header Stats */}
        <div className="absolute top-0 left-0 right-0 p-6 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-10">
          <div className="flex flex-col items-center justify-center gap-2">
            <h1 className="font-cinzel text-3xl md:text-4xl text-yellow-500 font-bold drop-shadow-sm">
              Dragon Hoard
            </h1>
            <div className="flex items-center gap-2 text-4xl font-bold text-yellow-400">
              <Coins className="fill-yellow-400 text-yellow-600" size={32} />
              <span>{Math.floor(gold).toLocaleString()}</span>
            </div>
            <div className="text-sm text-slate-400 font-mono">
              Lifetime: {Math.floor(totalLifetimeGold).toLocaleString()}
            </div>
          </div>
        </div>

        {/* The Dragon */}
        <div className="mt-20 md:mt-0 w-full max-w-lg">
          <DragonDisplay onDragonClick={handleDragonClick} clickDamage={clickDamage} />
        </div>

        {/* Footer Stats */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-slate-900/80 backdrop-blur-md border-t border-slate-800">
           <div className="flex justify-around items-center max-w-lg mx-auto">
              <div className="flex flex-col items-center text-red-400">
                <div className="flex items-center gap-1 text-sm uppercase tracking-widest font-bold">
                    <Flame size={16} /> Click
                </div>
                <div className="text-xl font-bold">{clickDamage.toLocaleString()}</div>
              </div>
              
              <div className="h-8 w-px bg-slate-700"></div>

              <div className="flex flex-col items-center text-blue-400">
                 <div className="flex items-center gap-1 text-sm uppercase tracking-widest font-bold">
                    <Activity size={16} /> Auto/Sec
                </div>
                <div className="text-xl font-bold">{autoDamage.toLocaleString()}</div>
              </div>
           </div>
        </div>
      </div>

      {/* Right Panel: Upgrades Shop */}
      <div className="flex-1 md:max-w-md lg:max-w-lg bg-slate-950 flex flex-col h-[50vh] md:h-screen shadow-2xl z-20">
        <div className="p-4 bg-dragon-base border-b border-dragon-light flex items-center justify-between shadow-lg">
          <h2 className="font-cinzel text-xl font-bold text-white flex items-center gap-2">
            Upgrades
          </h2>
          <button 
            onClick={() => setShowLore(true)}
            className="flex items-center gap-2 text-xs bg-black/30 hover:bg-black/50 px-3 py-1.5 rounded-full transition-colors border border-white/10"
          >
            <Book size={14} className={isGeneratingLore ? "animate-pulse text-yellow-400" : "text-slate-300"} />
            <span className="font-bold tracking-wide">CHRONICLE</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
          {UPGRADES.map(upgrade => {
            const qty = upgrades[upgrade.id] || 0;
            const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, qty));
            return (
              <UpgradeCard
                key={upgrade.id}
                upgrade={upgrade}
                quantity={qty}
                canAfford={gold >= cost}
                onBuy={buyUpgrade}
              />
            );
          })}
          
          <div className="pt-8 text-center text-slate-600 text-sm">
             <p>Keep growing, mighty dragon.</p>
          </div>
        </div>
      </div>

      <LoreModal 
        isOpen={showLore} 
        onClose={() => setShowLore(false)} 
        loreHistory={loreHistory} 
      />
    </div>
  );
};

export default App;
