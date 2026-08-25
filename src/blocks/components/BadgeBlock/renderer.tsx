import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Medal, Crown } from 'lucide-react';
import type { BadgeContent } from './index';

const iconMap: Record<string, React.ReactNode> = {
  'Trophy': <Trophy className="w-12 h-12" />,
  'Star': <Star className="w-12 h-12" />,
  'Medal': <Medal className="w-12 h-12" />,
  'Crown': <Crown className="w-12 h-12" />,
};

const colorMap = {
  yellow: 'from-amber-400 to-orange-500 text-yellow-900',
  blue: 'from-blue-400 to-indigo-500 text-blue-900',
  purple: 'from-purple-400 to-fuchsia-500 text-purple-900',
  green: 'from-emerald-400 to-teal-500 text-emerald-900',
};

export const BadgeRenderer = ({ content }: { content: any }) => {
  const data = content as BadgeContent;
  
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex justify-center my-8"
    >
      <div className="relative group cursor-default">
        {/* Glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-r ${colorMap[data.color]} opacity-50 blur-lg group-hover:opacity-75 transition duration-500 rounded-full`} />
        
        {/* Badge container */}
        <div className="relative bg-white border border-surface-200 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center max-w-sm w-full shadow-xl">
          <div className={`w-24 h-24 mb-6 rounded-full bg-gradient-to-br ${colorMap[data.color]} flex items-center justify-center text-white shadow-inner ring-4 ring-white`}>
            {iconMap[data.icon] || <Trophy className="w-12 h-12" />}
          </div>
          
          <h3 className="text-2xl font-black text-surface-900 mb-2">{data.title}</h3>
          <p className="text-surface-600 font-medium">{data.description}</p>
        </div>
      </div>
    </motion.div>
  );
};
