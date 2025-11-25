import React, { useEffect } from 'react';
import { Button } from '../components/Button';
import { ConfettiEffect } from '../components/Confetti';
import { playSound } from '../utils/audio';

interface CompletionScreenProps {
  score: number;
  xp: number;
  onHome: () => void;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({ score, xp, onHome }) => {
  useEffect(() => {
    playSound('complete');
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-white text-center">
      <ConfettiEffect />
      
      <div className="mb-8 relative">
        <div className="w-40 h-40 bg-yellow-400 rounded-full flex items-center justify-center mb-4 animate-bounce">
           <span className="text-6xl">🏆</span>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-yellow-500 mb-4">挑战成功!</h2>
      
      <div className="flex gap-4 w-full mb-12">
        <div className="flex-1 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4">
            <div className="text-gray-500 font-bold uppercase text-xs mb-1">本次得分</div>
            <div className="text-yellow-600 font-bold text-2xl">+{score}</div>
        </div>
        <div className="flex-1 bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
             <div className="text-gray-500 font-bold uppercase text-xs mb-1">总经验值</div>
             <div className="text-blue-600 font-bold text-2xl">{xp} XP</div>
        </div>
      </div>

      <Button fullWidth onClick={onHome}>
        返回地图
      </Button>
    </div>
  );
};
