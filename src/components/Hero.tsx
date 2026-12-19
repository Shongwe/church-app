import React from 'react';
import type { ModalType } from '../types';

interface HeroProps {
  onOpenModal: (type: ModalType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section
      id="home"
      className="relative min-h-[520px] flex items-center justify-center text-center text-white overflow-hidden"
    >
      {/* Background Image with Warm Red/Amber Worship Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1920&q=80")',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#3d1c10]/85 via-[#6e2c15]/70 to-[#141414]/90" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-20">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
          FEA Gundvwini
        </h1>
        <p className="text-lg sm:text-xl text-gray-100/95 mb-8 font-light drop-shadow">
          Spreading the Gospel of Jesus Christ to all creation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onOpenModal('visit')}
            className="w-full sm:w-auto bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Plan Your Visit
          </button>
          <button
            onClick={() => onOpenModal('directions')}
            className="w-full sm:w-auto bg-transparent hover:bg-white/15 border border-white text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded transition-colors"
          >
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
};