import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';

export const ConfirmationPage: React.FC = () => {
  const navigate = useNavigate();

  const details = [
    { label: 'Fecha y Hora', value: '25 de Enero - 16:00 PM' },
    { label: 'Centro de salud', value: 'Hospital Rebagliati' },
    { label: 'Tipo de cita', value: 'Control prenatal' },
    { label: 'Obstetra a cargo', value: 'Garay, P.' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-md mx-auto min-h-screen bg-white pb-12"
    >
      <Header showBack subtitle="CONFIRMACIÓN DE CITA" />
      
      <div className="p-0">
        <img 
          src="https://picsum.photos/seed/doctor/800/400" 
          alt="Doctor and patient" 
          className="w-full h-48 object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="px-6 py-6 space-y-6">
        <h3 className="text-xl font-bold text-[#2D3748] text-center">Por favor, revisa los detalles de tu cita</h3>

        <div className="space-y-4">
          {details.map((item, idx) => (
            <div key={idx} className="bg-[#FCE4EC] p-3 rounded-lg flex items-center">
              <p className="text-[#2D3748] font-medium">
                <span className="opacity-70">{item.label}: </span>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-4 pt-4">
          <Button onClick={() => navigate('/success')}>
            Confirmar Cita
          </Button>
          <Button variant="outline" onClick={() => navigate('/schedule')}>
            Regresar y Cambiar Datos
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
