import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center px-8 py-12 text-center max-w-md mx-auto min-h-screen bg-white"
    >
      <div className="flex items-center gap-4 mb-12">
        <div className="bg-[#F4A7BB] px-4 py-2 rounded-sm">
          <h1 className="text-3xl font-bold text-[#2D3748]">Vida Materna</h1>
        </div>
        <div className="w-16 h-16 bg-[#E0F2F1] rounded-full flex items-center justify-center border-2 border-pink-100 overflow-hidden">
           <img src="https://picsum.photos/seed/stork/100/100" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>

      <h2 className="text-[#F4A7BB] text-2xl font-semibold mb-8">Citas Prenatales</h2>

      <div className="relative mb-12">
        <div className="absolute inset-0 bg-pink-50 rounded-full scale-110 -z-10 blur-xl opacity-50" />
        <img 
          src="https://picsum.photos/seed/pregnant/400/400" 
          alt="Pregnant woman illustration" 
          className="w-64 h-64 object-cover rounded-full border-4 border-white shadow-lg"
          referrerPolicy="no-referrer"
        />
      </div>

      <p className="text-gray-500 italic leading-relaxed mb-12 px-4">
        Gestiona tus controles prenatales de manera rápida y segura. 
        Agenda nuevas citas o revisa las que ya tienes programadas.
      </p>

      <div className="w-full space-y-4">
        <Button onClick={() => navigate('/schedule')}>
          Agendar Nueva Cita
        </Button>
        <Button variant="outline" onClick={() => navigate('/my-appointments')}>
          Ver Mis Citas Programadas
        </Button>
      </div>
    </motion.div>
  );
};
