import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const SuccessPage: React.FC = () => {
  const navigate = useNavigate();

  const details = [
    { label: 'Fecha y Hora', value: '25 de Enero - 16:00 PM' },
    { label: 'Obstetra', value: 'Garay, P.' },
    { label: 'Ubicación', value: 'Hospital Rebagliati' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto min-h-screen bg-white pb-12 flex flex-col"
    >
      <div className="bg-[#F4A7BB] py-3 text-center">
        <h2 className="text-white font-bold uppercase tracking-widest text-lg">CITA CONFIRMADA</h2>
      </div>

      <div className="flex-1 px-8 py-10 flex flex-col items-center text-center">
        <div className="mb-6">
          <CheckCircle className="w-16 h-16 text-[#F4A7BB] fill-pink-50" />
        </div>

        <h3 className="text-2xl font-bold text-[#2D3748] mb-8">Tu cita ha sido programada con éxito</h3>

        <div className="w-full space-y-4 mb-10">
          {details.map((item, idx) => (
            <div key={idx} className="bg-[#FCE4EC] p-3 rounded-lg text-left shadow-sm">
              <p className="text-[#2D3748] font-medium">
                <span className="opacity-70">{item.label}: </span>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="w-full space-y-4">
          <button className="w-full border-2 border-[#F4A7BB] rounded-xl py-3 flex items-center justify-center gap-4 text-[#F4A7BB] font-bold uppercase tracking-wide">
            <ChevronLeft className="w-5 h-5" />
            ABRIR MAPA
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <Button onClick={() => {}}>
            Añadir al Calendario
          </Button>
          
          <Button variant="primary" onClick={() => navigate('/')}>
            Volver al Inicio
          </Button>
        </div>

        <div className="mt-12 space-y-1">
          <p className="text-gray-500 italic text-sm">“Recuerda llegar 15 min antes”</p>
          <p className="text-gray-500 italic text-sm">“Traer DNI y carnet”</p>
        </div>

        <div className="mt-auto pt-12 flex flex-col items-center">
           <div className="w-12 h-12 mb-2">
              <svg viewBox="0 0 24 24" fill="none" className="text-[#F4A7BB] w-full h-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" strokeWidth="2" />
                <path d="M12 13c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" stroke="currentColor" strokeWidth="2" />
              </svg>
           </div>
           <p className="text-[#F4A7BB] font-bold tracking-[0.2em] text-xs uppercase">VIDAMATERNA</p>
        </div>
      </div>
    </motion.div>
  );
};
