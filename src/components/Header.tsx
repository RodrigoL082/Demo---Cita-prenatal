import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = "Vida Materna", showBack = false, subtitle }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          {showBack && (
            <button onClick={() => navigate(-1)} className="p-1">
              <ArrowLeft className="w-6 h-6 text-[#2D3748]" />
            </button>
          )}
          <h1 className="text-2xl font-bold text-[#2D3748]">{title}</h1>
        </div>
        <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center overflow-hidden border border-pink-100">
           <img src="https://picsum.photos/seed/stork/100/100" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>
      {subtitle && (
        <div className="bg-[#F4A7BB] py-3 text-center">
          <h2 className="text-white font-bold uppercase tracking-widest text-lg">{subtitle}</h2>
        </div>
      )}
    </div>
  );
};
