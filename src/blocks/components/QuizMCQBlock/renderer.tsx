import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { QuizMCQContent } from './index';

export const QuizMCQRenderer = ({ content }: { content: any }) => {
  const data = content as QuizMCQContent;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const isCorrect = selectedId === data.correctAnswerId;

  const handleSubmit = () => {
    if (selectedId) {
      setHasSubmitted(true);
    }
  };

  return (
    <div className="bg-white border border-surface-200 rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 md:p-8 space-y-6">
        <h3 className="text-xl font-bold text-surface-900">{data.question}</h3>
        
        <div className="space-y-3">
          {data.options.map(opt => {
            const isSelected = selectedId === opt.id;
            const isCorrectOption = opt.id === data.correctAnswerId;
            
            let buttonClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ";
            
            if (!hasSubmitted) {
              buttonClass += isSelected 
                ? "border-primary-500 bg-primary-50 text-primary-900 shadow-sm" 
                : "border-surface-200 hover:border-surface-300 hover:bg-surface-50 text-surface-700";
            } else {
              if (isCorrectOption) {
                buttonClass += "border-green-500 bg-green-50 text-green-900";
              } else if (isSelected && !isCorrectOption) {
                buttonClass += "border-red-500 bg-red-50 text-red-900";
              } else {
                buttonClass += "border-surface-200 opacity-50 text-surface-500";
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => !hasSubmitted && setSelectedId(opt.id)}
                disabled={hasSubmitted}
                className={buttonClass}
              >
                <span className="font-medium text-lg">{opt.text}</span>
                {hasSubmitted && isCorrectOption && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                {hasSubmitted && isSelected && !isCorrectOption && <XCircle className="w-6 h-6 text-red-500" />}
              </button>
            );
          })}
        </div>

        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedId}
            className="w-full py-3 px-6 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Check Answer
          </button>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className={`p-6 rounded-xl border-l-4 ${isCorrect ? 'bg-green-50 border-green-500' : 'bg-surface-100 border-surface-400'}`}
            >
              <h4 className={`font-bold text-lg mb-2 ${isCorrect ? 'text-green-800' : 'text-surface-800'}`}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </h4>
              <p className="text-surface-700 leading-relaxed">
                {data.explanation}
              </p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
