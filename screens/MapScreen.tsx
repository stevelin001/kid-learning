import React from 'react';
import { Level } from '../types';
import { LEVELS } from '../constants';
import { Star, Lock, Play } from 'lucide-react';
import { playSound } from '../utils/audio';

interface MapScreenProps {
  onSelectLevel: (level: Level) => void;
  completedLevels: string[];
  xp: number;
}

export const MapScreen: React.FC<MapScreenProps> = ({ onSelectLevel, completedLevels, xp }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-green-50">
      <header className="sticky top-0 bg-white/90 backdrop-blur-sm p-4 border-b border-gray-200 z-10 flex justify-between items-center">
         <div className="flex items-center space-x-2">
           <span className="text-2xl font-bold text-yellow-500">👑</span>
           <span className="font-bold text-yellow-500">{xp} XP</span>
         </div>
         <h1 className="font-bold text-gray-600">二年级语文大闯关</h1>
         <div className="w-8"></div>
      </header>

      <div className="flex flex-col items-center py-8 space-y-8 pb-32">
        {LEVELS.map((level, index) => {
          const isCompleted = completedLevels.includes(level.id);
          const isLocked = index > 0 && !completedLevels.includes(LEVELS[index - 1].id);
          const isNext = !isLocked && !isCompleted;
          
          return (
            <div key={level.id} className="relative flex flex-col items-center group">
              <button
                disabled={isLocked}
                onClick={() => {
                  playSound('click');
                  onSelectLevel(level);
                }}
                className={`
                  w-24 h-24 rounded-full flex items-center justify-center border-b-8 transition-transform 
                  ${isLocked ? 'bg-gray-200 border-gray-300 cursor-not-allowed' : `${level.color} border-opacity-40 border-black/20 hover:scale-105 active:scale-95 shadow-lg`}
                `}
              >
                {isCompleted ? (
                   <Star className="text-yellow-300 w-12 h-12 fill-current" />
                ) : isLocked ? (
                   <Lock className="text-gray-400 w-10 h-10" />
                ) : (
                   <Play className="text-white w-12 h-12 fill-current ml-1" />
                )}
              </button>
              
              {/* Connector Line */}
              {index < LEVELS.length - 1 && (
                <div className="absolute top-24 w-2 h-8 bg-gray-200 -z-10 rounded-full"></div>
              )}

              {/* Label */}
              <div className="mt-3 bg-white px-3 py-1 rounded-xl border border-gray-200 font-bold text-sm text-gray-600 shadow-sm max-w-[150px] text-center">
                {level.title}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
