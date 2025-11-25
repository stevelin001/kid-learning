import React, { useState, useEffect } from 'react';
import { Level, QuestionType, Question } from '../types';
import { Button } from '../components/Button';
import { X, Heart, MessageCircle } from 'lucide-react';
import { playSound } from '../utils/audio';
import { getExplanation } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface GameScreenProps {
  level: Level;
  onComplete: (score: number) => void;
  onExit: () => void;
  hearts: number;
  onLoseHeart: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ level, onComplete, onExit, hearts, onLoseHeart }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [matchingPairs, setMatchingPairs] = useState<{left: string, right: string}[]>([]);
  const [orderedList, setOrderedList] = useState<string[]>([]);
  
  // Status: 'idle', 'checked_correct', 'checked_wrong'
  const [status, setStatus] = useState<'idle' | 'checked_correct' | 'checked_wrong'>('idle');
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const question = level.questions[currentQIndex];
  const progress = ((currentQIndex) / level.questions.length) * 100;

  useEffect(() => {
    // Reset state when question changes
    setSelectedOption(null);
    setMatchingPairs([]);
    if (question.type === QuestionType.ORDERING) {
      // Shuffle for ordering
      setOrderedList([...question.options].sort(() => Math.random() - 0.5));
    } else {
        setOrderedList([]);
    }
    setStatus('idle');
    setAiExplanation(null);
  }, [currentQIndex, question]);

  const handleCheck = () => {
    let isCorrect = false;

    if (question.type === QuestionType.MULTIPLE_CHOICE) {
      isCorrect = selectedOption === question.correctAnswer;
    } else if (question.type === QuestionType.ORDERING) {
      isCorrect = JSON.stringify(orderedList) === JSON.stringify(question.correctAnswer);
    } else if (question.type === QuestionType.MATCHING) {
        // Matching logic is handled progressively, checking is final
        isCorrect = matchingPairs.length === question.correctAnswer.length;
    }

    if (isCorrect) {
      playSound('correct');
      setStatus('checked_correct');
    } else {
      playSound('wrong');
      setStatus('checked_wrong');
      onLoseHeart();
    }
  };

  const handleNext = () => {
    playSound('click');
    if (status === 'checked_wrong' && hearts <= 0) {
      onExit(); // Game Over handled in parent or here
      return;
    }

    if (currentQIndex < level.questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      onComplete(10 * level.questions.length); // Simple score calculation
    }
  };

  const askAI = async () => {
    setIsLoadingAI(true);
    const userAnswerStr = typeof selectedOption === 'string' ? selectedOption : 'My selection';
    const correctAnswerStr = typeof question.correctAnswer === 'string' ? question.correctAnswer : JSON.stringify(question.correctAnswer);
    
    const explanation = await getExplanation(question.prompt, userAnswerStr, correctAnswerStr);
    setAiExplanation(explanation);
    setIsLoadingAI(false);
  };

  // --- Rendering Specific Question Types ---

  const renderMultipleChoice = () => (
    <div className="grid grid-cols-1 gap-4 w-full">
      {question.options.map((opt, idx) => (
        <button
          key={idx}
          onClick={() => {
            if (status !== 'idle') return;
            setSelectedOption(opt);
            playSound('click');
          }}
          className={`
            p-4 text-lg border-2 rounded-xl text-left transition-colors
            ${selectedOption === opt 
              ? 'bg-blue-100 border-blue-400 text-blue-700' 
              : 'bg-white border-gray-200 hover:bg-gray-50'
            }
            ${status === 'checked_correct' && opt === question.correctAnswer ? 'bg-green-100 border-green-500 text-green-700' : ''}
            ${status === 'checked_wrong' && opt === selectedOption ? 'bg-red-100 border-red-500 text-red-700' : ''}
          `}
        >
          <div className="flex items-center">
            <div className={`w-6 h-6 rounded-md border flex items-center justify-center mr-3 text-xs font-bold
               ${selectedOption === opt ? 'bg-blue-500 border-blue-500 text-white' : 'border-gray-300 text-gray-400'}
            `}>
              {String.fromCharCode(65 + idx)}
            </div>
            {opt}
          </div>
        </button>
      ))}
    </div>
  );

  const renderOrdering = () => {
    const moveItem = (fromIndex: number, toIndex: number) => {
        if (status !== 'idle') return;
        const updated = [...orderedList];
        const [moved] = updated.splice(fromIndex, 1);
        updated.splice(toIndex, 0, moved);
        setOrderedList(updated);
        playSound('click');
    };

    return (
        <div className="space-y-2 w-full">
            {orderedList.map((item, idx) => (
                <div key={item} className="flex items-center gap-2">
                     <div className="text-gray-400 font-bold w-6">{idx + 1}.</div>
                     <div className="flex-1 flex gap-1">
                        <button 
                            disabled={idx === 0 || status !== 'idle'}
                            onClick={() => moveItem(idx, idx - 1)}
                            className="p-2 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-30">↑</button>
                        <div className={`
                            flex-1 p-3 bg-white border-2 rounded-xl font-medium text-center
                            ${status === 'checked_correct' ? 'border-green-500 bg-green-50' : 
                              status === 'checked_wrong' ? 'border-red-500 bg-red-50' : 'border-gray-200'}
                        `}>
                            {item}
                        </div>
                         <button 
                            disabled={idx === orderedList.length - 1 || status !== 'idle'}
                            onClick={() => moveItem(idx, idx + 1)}
                            className="p-2 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-30">↓</button>
                     </div>
                </div>
            ))}
        </div>
    );
  };

  const renderMatching = () => {
      // In a real app this would be a complex drag and drop. 
      // Simplified version: Click Left, Click Right to pair.
      const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
      
      const leftOptions = question.correctAnswer.map((p: any) => p.left).sort(); 
      const rightOptions = question.correctAnswer.map((p: any) => p.right).sort(); // Should ideally be shuffled

      const isPaired = (val: string) => matchingPairs.some(p => p.left === val || p.right === val);
      
      const handleMatchClick = (side: 'left' | 'right', val: string) => {
          if (status !== 'idle' || isPaired(val)) return;
          playSound('click');

          if (side === 'left') {
              setSelectedLeft(val);
          } else {
              if (selectedLeft) {
                  // Check if correct immediately for this simplified game style or allow queueing
                  // Here we just queue the visual pair
                  setMatchingPairs([...matchingPairs, { left: selectedLeft, right: val }]);
                  setSelectedLeft(null);
              }
          }
      };

      return (
          <div className="flex justify-between w-full gap-4">
              <div className="flex flex-col gap-4 flex-1">
                  {leftOptions.map((opt: string) => (
                      <button
                        key={opt}
                        disabled={isPaired(opt)}
                        onClick={() => handleMatchClick('left', opt)}
                        className={`p-3 rounded-xl border-2 text-sm font-bold min-h-[60px] flex items-center justify-center
                            ${isPaired(opt) ? 'bg-gray-100 text-gray-400 border-gray-100' : 
                              selectedLeft === opt ? 'border-blue-500 bg-blue-50 text-blue-700' : 'bg-white border-gray-200'}
                        `}
                      >
                          {opt}
                      </button>
                  ))}
              </div>
              <div className="flex flex-col gap-4 flex-1">
                  {rightOptions.map((opt: string) => (
                      <button
                        key={opt}
                         disabled={isPaired(opt)}
                         onClick={() => handleMatchClick('right', opt)}
                        className={`p-3 rounded-xl border-2 text-sm font-bold min-h-[60px] flex items-center justify-center
                            ${isPaired(opt) ? 'bg-green-100 text-green-700 border-green-200' : 'bg-white border-gray-200'}
                        `}
                      >
                          {opt}
                      </button>
                  ))}
              </div>
          </div>
      )
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4">
        <button onClick={onExit} className="text-gray-400 hover:bg-gray-100 p-1 rounded-full"><X /></button>
        <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-green-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center text-red-500 font-bold text-lg">
          <Heart className="fill-current w-6 h-6 mr-1" /> {hearts}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center max-w-lg mx-auto w-full">
        <h2 className="text-2xl font-bold text-gray-700 mb-2 w-full text-left">{question.prompt}</h2>
        {question.subPrompt && <p className="text-gray-500 mb-8 w-full text-left">{question.subPrompt}</p>}

        {question.type === QuestionType.MULTIPLE_CHOICE && renderMultipleChoice()}
        {question.type === QuestionType.ORDERING && renderOrdering()}
        {question.type === QuestionType.MATCHING && renderMatching()}
      </div>

      {/* Footer / Feedback Area */}
      <div className={`p-4 border-t ${
          status === 'idle' ? 'bg-white border-gray-200' :
          status === 'checked_correct' ? 'bg-green-100 border-green-200' :
          'bg-red-100 border-red-200'
      }`}>
        <div className="max-w-lg mx-auto w-full">
            {status === 'checked_correct' && (
                <div className="mb-4 flex items-center gap-2">
                    <div className="bg-white p-2 rounded-full text-green-500"><div className="text-2xl">✓</div></div>
                    <div className="font-bold text-green-700 text-xl">太棒了！</div>
                </div>
            )}
            
            {status === 'checked_wrong' && (
                <div className="mb-4">
                     <div className="flex items-center gap-2 mb-2">
                        <div className="bg-white p-2 rounded-full text-red-500"><div className="text-2xl">✗</div></div>
                        <div className="font-bold text-red-700 text-xl">正确答案：</div>
                     </div>
                     <div className="text-red-600 ml-12 mb-2">
                         {typeof question.correctAnswer === 'string' ? question.correctAnswer : '请重试'}
                     </div>
                     <div className="ml-12 text-sm text-gray-600 mb-2">{question.explanation}</div>
                     
                     {!aiExplanation ? (
                         <button 
                            onClick={askAI}
                            disabled={isLoadingAI}
                            className="ml-12 text-blue-500 font-bold flex items-center gap-1 hover:underline text-sm"
                         >
                            <MessageCircle size={16} /> 
                            {isLoadingAI ? 'AI 思考中...' : '问问 AI 老师为什么？'}
                         </button>
                     ) : (
                         <div className="ml-12 p-3 bg-white/50 rounded-lg text-sm text-gray-700 mt-2 border border-blue-200">
                             <div className="font-bold text-blue-500 mb-1 flex items-center gap-1"><MessageCircle size={14}/> AI 老师说：</div>
                             <ReactMarkdown>{aiExplanation}</ReactMarkdown>
                         </div>
                     )}
                </div>
            )}

            {status === 'idle' ? (
                <Button fullWidth onClick={handleCheck} disabled={(!selectedOption && question.type === QuestionType.MULTIPLE_CHOICE)}>
                    检查
                </Button>
            ) : (
                <Button 
                    fullWidth 
                    variant={status === 'checked_correct' ? 'primary' : 'danger'}
                    onClick={handleNext}
                >
                    {currentQIndex === level.questions.length - 1 ? '完成' : '继续'}
                </Button>
            )}
        </div>
      </div>
    </div>
  );
};
