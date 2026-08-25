import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import type { AnimatedExplainerContent } from './index';

export const AnimatedExplainerRenderer = ({ content }: { content: any }) => {
  const data = content as AnimatedExplainerContent;
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= data.steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2500); // 2.5s per step
    }
    return () => clearInterval(interval);
  }, [isPlaying, data.steps.length]);

  const togglePlay = () => {
    if (currentStep >= data.steps.length - 1) {
      setCurrentStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const getVariants = () => {
    switch (data.animationStyle) {
      case 'fade':
        return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
      case 'scale':
        return { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.1 } };
      case 'slide':
      default:
        return { initial: { opacity: 0, x: 50 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -50 } };
    }
  };

  return (
    <div className="bg-surface-900 text-surface-50 rounded-2xl overflow-hidden shadow-lg border border-surface-800">
      <div className="p-4 border-b border-surface-800 flex justify-between items-center bg-surface-950">
        <h4 className="font-bold text-surface-200">{data.title}</h4>
        <div className="flex gap-2">
          <button onClick={() => setCurrentStep(0)} className="p-2 hover:bg-surface-800 rounded transition-colors text-surface-400 hover:text-surface-50" title="Restart">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={togglePlay} className="p-2 hover:bg-surface-800 rounded transition-colors text-surface-400 hover:text-surface-50 text-primary-400" title={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      </div>
      
      <div className="h-64 relative flex items-center justify-center p-8 text-center overflow-hidden">
        <AnimatePresence mode="wait">
          {data.steps.map((step, idx) => (
            idx === currentStep && (
              <motion.div
                key={step.id}
                variants={getVariants()}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute w-full px-8 text-2xl md:text-3xl font-medium leading-relaxed"
              >
                {step.text}
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-surface-800 flex justify-center gap-2">
        {data.steps.map((step, idx) => (
          <button 
            key={step.id}
            onClick={() => { setCurrentStep(idx); setIsPlaying(false); }}
            className={`h-2 rounded-full transition-all duration-300 ${idx === currentStep ? 'w-8 bg-primary-500' : 'w-2 bg-surface-700 hover:bg-surface-600'}`}
            aria-label={`Go to step ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
