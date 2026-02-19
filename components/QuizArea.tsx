import React, { useState } from 'react';
import { Brain, CheckCircle, XCircle, Trophy, Play } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { QuizQuestion } from '../types';

const QuizArea: React.FC = () => {
  const [gameStatus, setGameStatus] = useState<'idle' | 'loading' | 'playing' | 'finished'>('idle');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const startGame = async (difficulty: 'easy' | 'hard') => {
    setGameStatus('loading');
    const qs = await geminiService.generateQuiz(difficulty);
    if (qs) {
      setQuestions(qs);
      setCurrentIndex(0);
      setScore(0);
      setGameStatus('playing');
      resetRound();
    } else {
      setGameStatus('idle'); // Handle error
    }
  };

  const resetRound = () => {
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return; // Prevent changing answer
    setSelectedOption(index);
    setShowExplanation(true);
    
    if (index === questions[currentIndex].correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      resetRound();
    } else {
      setGameStatus('finished');
    }
  };

  return (
    <div className="rounded-2xl bg-white/5 p-6 shadow-xl ring-1 ring-white/10 min-h-[500px] flex flex-col justify-center">
      
      {gameStatus === 'idle' && (
        <div className="text-center space-y-8 animate-fade-in">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-purple-500/20">
            <Brain className="h-10 w-10 text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Ramadan Knowledge Quiz</h2>
            <p className="mt-2 text-gray-400">Test your knowledge about history and rulings.</p>
          </div>
          <div className="flex flex-col gap-4 max-w-xs mx-auto">
            <button 
              onClick={() => startGame('easy')}
              className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
            >
              Start Easy Quiz
            </button>
            <button 
              onClick={() => startGame('hard')}
              className="rounded-xl border border-purple-500/50 bg-transparent px-6 py-3 font-semibold text-purple-300 transition hover:bg-purple-500/20"
            >
              Start Hard Quiz
            </button>
          </div>
        </div>
      )}

      {gameStatus === 'loading' && (
        <div className="text-center animate-pulse">
          <p className="text-xl text-purple-300">Generating Questions...</p>
        </div>
      )}

      {gameStatus === 'playing' && questions.length > 0 && (
        <div className="w-full max-w-2xl mx-auto animate-fade-in">
          <div className="mb-6 flex items-center justify-between text-sm text-gray-400">
            <span>Question {currentIndex + 1}/{questions.length}</span>
            <span>Score: {score}</span>
          </div>

          <h3 className="mb-8 text-xl font-bold text-white md:text-2xl">
            {questions[currentIndex].question}
          </h3>

          <div className="space-y-3">
            {questions[currentIndex].options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === questions[currentIndex].correctAnswerIndex;
              const showResult = selectedOption !== null;

              let btnClass = "w-full rounded-xl border p-4 text-left transition-all duration-200 ";
              
              if (showResult) {
                if (isCorrect) btnClass += "border-green-500 bg-green-500/20 text-green-200";
                else if (isSelected) btnClass += "border-red-500 bg-red-500/20 text-red-200";
                else btnClass += "border-white/5 bg-white/5 text-gray-400 opacity-50";
              } else {
                btnClass += "border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:border-purple-500/50";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={showResult}
                  className={btnClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && isCorrect && <CheckCircle className="h-5 w-5 text-green-400" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-400" />}
                  </div>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mt-6 animate-fade-in">
              <div className="rounded-lg bg-blue-900/30 p-4 text-blue-200 border border-blue-500/30 text-sm mb-6">
                <span className="font-bold">Explanation: </span>
                {questions[currentIndex].explanation}
              </div>
              <button
                onClick={nextQuestion}
                className="w-full rounded-xl bg-white px-6 py-3 font-bold text-gray-900 transition hover:bg-gray-200 flex items-center justify-center gap-2"
              >
                <span>{currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
                <Play className="h-4 w-4 fill-current" />
              </button>
            </div>
          )}
        </div>
      )}

      {gameStatus === 'finished' && (
        <div className="text-center animate-fade-in">
          <Trophy className="mx-auto mb-6 h-20 w-20 text-yellow-400" />
          <h2 className="text-3xl font-bold text-white">Quiz Completed!</h2>
          <p className="mt-2 text-xl text-gray-300">
            You scored <span className="font-bold text-purple-400">{score}</span> out of {questions.length}
          </p>
          
          <div className="mt-8">
            <p className="mb-6 text-gray-400">
              {score === questions.length ? "Perfect score! MashaAllah!" : 
               score > questions.length / 2 ? "Great job! Keep learning." : 
               "Good effort! Try again to improve."}
            </p>
            <button
              onClick={() => setGameStatus('idle')}
              className="rounded-xl bg-purple-600 px-8 py-3 font-bold text-white transition hover:bg-purple-500"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizArea;
