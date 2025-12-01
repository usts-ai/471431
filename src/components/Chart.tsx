import React from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  data: number[];
  labels: string[];
  title: string;
  color: string;
  delay?: number;
}

const Chart: React.FC<ChartProps> = ({ data, labels, title, color, delay = 0 }) => {
  const maxValue = Math.max(...data);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h3 className="text-xl font-bold text-[#355E3B] mb-6">{title}</h3>
      <div className="flex items-end justify-between h-64 space-x-2">
        {data.map((value, index) => {
          const height = (value / maxValue) * 100;
          return (
            <motion.div
              key={index}
              className="flex-1 flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + index * 0.1 }}
            >
              <motion.div
                className="w-full rounded-t-lg relative group cursor-pointer"
                style={{ backgroundColor: color }}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: delay + index * 0.1, duration: 0.5, type: 'spring' }}
                whileHover={{ scale: 1.1, opacity: 0.8 }}
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {value}
                </div>
              </motion.div>
              <span className="text-xs text-gray-600 mt-2 text-center">{labels[index]}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Chart;
