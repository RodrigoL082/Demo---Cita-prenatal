import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { ChevronDown } from 'lucide-react';
import { HEALTH_CENTERS } from '../data/mockData';
import { motion } from 'framer-motion';

export const AvailabilityPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCenter, setSelectedCenter] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-md mx-auto min-h-screen bg-white pb-12"
    >
      <Header subtitle="RESULTADOS DE DISPONIBILIDAD" />
      
      <div className="p-6 space-y-6">
        {/* Date/Time Selection */}
        <div className="flex gap-4">
          <div className="w-1/3 bg-[#F3E5E5] p-4 rounded-xl flex items-center justify-center text-center">
            <p className="font-bold text-[#2D3748] text-sm leading-tight">FECHA Y HORA:</p>
          </div>
          <div className="flex-1 bg-[#FCE4EC] p-4 rounded-xl flex items-center justify-between shadow-sm border-r-4 border-pink-200">
            <div className="text-center w-full">
              <p className="text-[#2D3748] font-medium">25 enero</p>
              <p className="text-[#2D3748] font-medium">16:00 PM</p>
            </div>
            <ChevronDown className="text-gray-400" />
          </div>
        </div>

        {/* Doctor Selection */}
        <div className="flex gap-4">
          <div className="w-1/3 bg-[#F3E5E5] p-4 rounded-xl flex items-center justify-center text-center">
            <p className="font-bold text-[#2D3748] text-sm leading-tight">MÉDICO</p>
          </div>
          <div className="flex-1 bg-[#FCE4EC] p-4 rounded-xl flex items-center justify-between shadow-sm border-r-4 border-pink-200">
            <div className="text-center w-full">
              <p className="text-[#2D3748] font-medium">Garay, P.</p>
            </div>
            <ChevronDown className="text-gray-400" />
          </div>
        </div>

        {/* Health Center Selection */}
        <div className="flex gap-4">
          <div className="w-1/3 bg-[#F3E5E5] p-4 rounded-xl flex items-center justify-center text-center">
            <p className="font-bold text-[#2D3748] text-sm leading-tight">CENTRO DE SALUD</p>
          </div>
          <div className="flex-1 bg-[#FCE4EC] rounded-xl overflow-hidden shadow-sm border-r-4 border-pink-200">
            <div className="p-4 flex items-center justify-between border-b border-pink-100">
              <div className="w-full h-[2px] bg-gray-400 mx-auto max-w-[60px]" />
              <ChevronDown className="text-gray-400" />
            </div>
            <div className="bg-[#FCE4EC]">
              {HEALTH_CENTERS.map((center, idx) => (
                <button 
                  key={center}
                  onClick={() => setSelectedCenter(center)}
                  className={`w-full p-2 text-[#2D3748] text-sm border-b border-pink-100 last:border-0 hover:bg-pink-100 transition-colors ${selectedCenter === center ? 'bg-pink-200 font-bold' : ''}`}
                >
                  {center}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8">
          <Button onClick={() => navigate('/confirmation')}>
            Confirmar Elección
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
