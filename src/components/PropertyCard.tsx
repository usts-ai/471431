import React from 'react';
import { motion } from 'framer-motion';

interface PropertyCardProps {
  id: number;
  title: string;
  address: string;
  rent: number;
  status: 'occupé' | 'libre' | 'en attente';
  image: string;
  delay?: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  title,
  address,
  rent,
  status,
  image,
  delay = 0,
}) => {
  const statusColors = {
    occupé: 'bg-green-100 text-green-800',
    libre: 'bg-blue-100 text-blue-800',
    'en attente': 'bg-yellow-100 text-yellow-800',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.2 }}
        >
          {status}
        </motion.div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#355E3B] mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex items-center">
          <span className="mr-2">📍</span>
          {address}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Loyer mensuel</p>
            <p className="text-2xl font-bold text-[#4A90E2]">{rent} €</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-[#4A90E2] text-white rounded-lg font-medium hover:bg-[#3a7bc8] transition-colors"
          >
            Voir détails
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
