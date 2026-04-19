import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { SlotScene } from '../game/SlotScene';
import { GameUI } from './GameUI';
import AuthOverlay from './AuthOverlay';

export const GameComponent: React.FC = () => {
  const gameRef = useRef<HTMLDivElement>(null);
  const [gameInstance, setGameInstance] = useState<Phaser.Game | null>(null);
  const [user, setUser] = useState<{ name: string; email: string; photo?: string } | null>(null);

  useEffect(() => {
    if (!gameRef.current || gameInstance) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: gameRef.current,
      width: 1200,
      height: 800,
      transparent: true,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      physics: {
        default: 'arcade',
      },
      scene: [SlotScene],
    };

    const game = new Phaser.Game(config);
    setGameInstance(game);

    return () => {
      game.destroy(true);
      setGameInstance(null);
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-zinc-950 overflow-hidden">
      {/* Background visual flair */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-60 pointer-events-none" />
      
      {/* Phaser Canvas */}
      <div ref={gameRef} className="w-full h-full" />

      {/* React UI Overlays */}
      {!user ? (
        <AuthOverlay onLogin={setUser} />
      ) : (
        <GameUI gameInstance={gameInstance} />
      )}
    </div>
  );
};