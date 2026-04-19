import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Plus, 
  Minus, 
  RefreshCw, 
  ArrowDownCircle, 
  ArrowUpCircle, 
  UserPlus, 
  Volume2,
  VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioManager } from '../utils/audio';
import { DepositModal } from './DepositModal';
import { WithdrawalModal } from './WithdrawalModal';
import { RegistrationForm } from './RegistrationForm';
import { ScatterDisplay } from './ScatterDisplay';

interface GameUIProps {
  gameInstance: Phaser.Game | null;
}

export const GameUI: React.FC<GameUIProps> = ({ gameInstance }) => {
  const [bet, setBet] = useState(2);
  const [balance, setBalance] = useState(100);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showAutoOptions, setShowAutoOptions] = useState(false);
  const [autoSpinsRemaining, setAutoSpinsRemaining] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const [modalType, setModalType] = useState<'deposit' | 'withdraw' | 'register' | null>(null);

  useEffect(() => {
    if (!gameInstance) return;

    const onSpinStart = () => {
        setIsSpinning(true);
        audioManager.playSfx('click');
    };
    const onSpinEnd = (result: any) => {
      setIsSpinning(false);
      if (result.wins && result.wins.length > 0) {
        setBalance(prev => prev + result.wins.length * bet * 2);
        audioManager.playSfx('win');
      }
    };

    gameInstance.events.on('spin-started', onSpinStart);
    gameInstance.events.on('spin-finished', onSpinEnd);

    return () => {
      gameInstance.events.off('spin-started', onSpinStart);
      gameInstance.events.off('spin-finished', onSpinEnd);
    };
  }, [gameInstance, bet]);

  useEffect(() => {
    if (autoSpinsRemaining > 0 && !isSpinning && gameInstance) {
      const timer = setTimeout(() => {
        handleSpin();
        setAutoSpinsRemaining(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [autoSpinsRemaining, isSpinning, gameInstance]);

  const handleSpin = () => {
    if (isSpinning || balance < bet) return;
    setBalance(prev => prev - bet);
    gameInstance?.events.emit('spin-request');
  };

  const adjustBet = (dir: 'inc' | 'dec') => {
    audioManager.playSfx('click');
    setBet(prev => {
      let next = dir === 'inc' ? prev + 2 : prev - 2;
      next = Math.max(2, Math.min(10, next));
      gameInstance?.events.emit('update-bet', next);
      return next;
    });
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    audioManager.setMute(next);
    localStorage.setItem('game_muted', next.toString());
  };

  useEffect(() => {
    const saved = localStorage.getItem('game_muted') === 'true';
    setIsMuted(saved);
    audioManager.setMute(saved);
    audioManager.playMusic();
  }, []);

  const startAutoSpin = (count: number) => {
    audioManager.playSfx('click');
    setAutoSpinsRemaining(count);
    setShowAutoOptions(false);
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 sm:p-6 font-sans select-none">
      {/* Visual Background Decoration */}
      <ScatterDisplay />

      {/* Top Bar */}
      <div className="flex justify-between items-start pointer-events-auto relative z-20">
        <div className="flex flex-col gap-2">
          <div className="bg-zinc-900/90 border border-zinc-700 px-4 py-2 rounded-xl backdrop-blur-md shadow-xl">
            <span className="text-zinc-500 text-[10px] font-black uppercase block tracking-widest">Balance</span>
            <span className="text-2xl font-black text-yellow-400">R {balance.toLocaleString()}</span>
          </div>
          <button 
            onClick={() => { setModalType('register'); audioManager.playSfx('click'); }}
            className="flex items-center gap-2 bg-zinc-800/80 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg border border-zinc-600 transition-all text-sm font-semibold shadow-lg"
          >
            <UserPlus size={16} className="text-purple-400" /> REGISTER
          </button>
        </div>

        <div className="flex flex-col items-end gap-2">
            <div className="flex gap-2">
            <button 
                onClick={() => { setModalType('deposit'); audioManager.playSfx('click'); }}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl shadow-lg shadow-green-900/30 transition-all font-bold"
            >
                <ArrowDownCircle size={18} /> DEPOSIT
            </button>
            <button 
                onClick={() => { setModalType('withdraw'); audioManager.playSfx('click'); }}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-900/30 transition-all font-bold"
            >
                <ArrowUpCircle size={18} /> WITHDRAW
            </button>
            </div>
            <button 
                onClick={toggleMute}
                className="p-2 rounded-full bg-zinc-900/50 border border-zinc-700 text-zinc-400 hover:text-white transition-all"
            >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-col items-center gap-4 pointer-events-auto mb-4 sm:mb-12 relative z-20">
        <div className="flex items-center gap-4 bg-zinc-900/95 border border-zinc-700 p-3 sm:p-5 rounded-3xl shadow-2xl backdrop-blur-xl ring-1 ring-white/10">
          
          {/* Bet Controls */}
          <div className="flex flex-col items-center">
            <span className="text-zinc-500 text-[10px] font-black uppercase mb-1 tracking-widest">Bet Amount</span>
            <div className="flex items-center gap-3 bg-zinc-800 p-1.5 rounded-2xl border border-zinc-700">
              <button 
                onClick={() => adjustBet('dec')}
                className="w-10 h-10 flex items-center justify-center bg-zinc-700 hover:bg-zinc-600 rounded-xl text-white transition-all active:scale-95"
              >
                <Minus size={20} />
              </button>
              <div className="w-16 text-center">
                <span className="text-xl font-black text-white">R {bet}</span>
              </div>
              <button 
                onClick={() => adjustBet('inc')}
                className="w-10 h-10 flex items-center justify-center bg-zinc-700 hover:bg-zinc-600 rounded-xl text-white transition-all active:scale-95"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Spin Button */}
          <div className="relative">
            <button 
              onClick={handleSpin}
              disabled={isSpinning}
              className={`
                group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-all
                ${isSpinning ? 'bg-zinc-700 cursor-not-allowed opacity-50' : 'bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 hover:scale-105 active:scale-90 shadow-[0_0_40px_rgba(234,179,8,0.3)]'}
              `}
            >
              <div className="absolute inset-1 rounded-full border-4 border-black/10" />
              <Play 
                size={32} 
                className={`text-zinc-900 fill-zinc-900 transition-transform ${isSpinning ? 'animate-pulse scale-75' : 'group-hover:scale-110'}`} 
              />
            </button>
          </div>

          {/* Auto Spin Button */}
          <div className="relative">
            <button 
              onClick={() => { setShowAutoOptions(!showAutoOptions); audioManager.playSfx('click'); }}
              className={`
                w-12 h-12 flex items-center justify-center rounded-2xl border border-zinc-700 transition-all
                ${autoSpinsRemaining > 0 ? 'bg-yellow-500 text-black animate-pulse' : 'bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700'}
              `}
            >
              {autoSpinsRemaining > 0 ? (
                <span className="font-black text-xs">{autoSpinsRemaining}</span>
              ) : (
                <RefreshCw size={20} />
              )}
            </button>

            {/* Auto Spin Menu */}
            <AnimatePresence>
              {showAutoOptions && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-700 p-2 rounded-2xl flex flex-col gap-1 shadow-2xl min-w-[80px]"
                >
                  <span className="text-[10px] font-black text-zinc-500 text-center uppercase py-1">Auto</span>
                  {[10, 20, 30, 50, 100].map(val => (
                    <button 
                      key={val}
                      onClick={() => startAutoSpin(val)}
                      className="px-4 py-2 hover:bg-yellow-500 hover:text-black text-white text-sm font-bold rounded-lg transition-colors text-center"
                    >
                      {val}
                    </button>
                  ))}
                  {autoSpinsRemaining > 0 && (
                     <button 
                     onClick={() => { setAutoSpinsRemaining(0); audioManager.playSfx('click'); }}
                     className="px-4 py-2 text-red-500 text-[10px] font-black uppercase hover:bg-red-500/10 rounded-lg text-center"
                   >
                     Stop
                   </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modals */}
      <DepositModal isOpen={modalType === 'deposit'} onClose={() => setModalType(null)} />
      <WithdrawalModal isOpen={modalType === 'withdraw'} onClose={() => setModalType(null)} />
      <RegistrationForm isOpen={modalType === 'register'} onClose={() => setModalType(null)} />
    </div>
  );
};