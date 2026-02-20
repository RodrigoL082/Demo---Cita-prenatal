import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Search, Calendar, ChevronDown } from 'lucide-react';
import { APPOINTMENT_TYPES, WEEKS } from '../data/mockData';
import { motion } from 'framer-motion';

export const SchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedWeek, setSelectedWeek] = useState('');
  const [selectedType, setSelectedType] = useState('regular');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-md mx-auto min-h-screen bg-[#F7FAFC] pb-12"
    >
      <Header showBack title="Vida Materna" />
      
      <div className="px-6 py-4 space-y-6">
        {/* Week Selection */}
        <section>
          <label className="block text-[#2D3748] font-bold mb-2">Semana de embarazo</label>
          <div className="relative">
            <select 
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="w-full bg-[#F4A7BB] text-white p-4 rounded-xl appearance-none font-medium focus:outline-none"
            >
              <option value="" disabled>Selecciona la semana</option>
              {WEEKS.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
          </div>
          <p className="text-xs text-gray-400 mt-2">Ayuda a priorizar el tipo de control según etapa de gestación</p>
        </section>

        {/* Appointment Type */}
        <section>
          <label className="block text-[#2D3748] font-bold mb-4">Tipo de cita</label>
          <div className="space-y-3">
            {APPOINTMENT_TYPES.map(type => (
              <label 
                key={type.id}
                className={`flex items-center p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedType === type.id ? 'bg-[#F4A7BB] border-[#F4A7BB] text-white' : 'bg-white border-transparent text-[#2D3748] shadow-sm'
                }`}
              >
                <input 
                  type="radio" 
                  name="type" 
                  className="hidden" 
                  checked={selectedType === type.id}
                  onChange={() => setSelectedType(type.id)}
                />
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 ${
                  selectedType === type.id ? 'border-white bg-white' : 'border-gray-300'
                }`}>
                  {selectedType === type.id && <div className="w-3 h-3 rounded-full bg-[#F4A7BB]" />}
                </div>
                <div>
                  <p className="font-bold">{type.title}</p>
                  <p className={`text-xs ${selectedType === type.id ? 'text-pink-50' : 'text-gray-400'}`}>{type.description}</p>
                </div>
              </label>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">El tipo de cita define la duración y requisitos</p>
        </section>

        {/* Health Center */}
        <section>
          <label className="block text-[#2D3748] font-bold mb-2">Establecimiento de salud</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Buscar establecimiento (nombre o distrito)"
              className="w-full bg-[#FCE4EC] p-4 pl-12 rounded-xl focus:outline-none text-gray-600 placeholder:text-gray-400"
            />
          </div>
        </section>

        {/* Date Selection */}
        <section>
          <label className="block text-[#2D3748] font-bold mb-2">Fecha tentativa</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Elige una fecha"
              className="w-full bg-[#FCE4EC] p-4 pl-12 rounded-xl focus:outline-none text-gray-600 placeholder:text-gray-400"
            />
          </div>
          <p className="text-xs text-gray-400 mt-2">La disponibilidad dependerá del establecimiento y el tipo de cita</p>
        </section>

        <Button onClick={() => navigate('/availability')} className="mt-4">
          Continuar
        </Button>
      </div>
    </motion.div>
  );
};
