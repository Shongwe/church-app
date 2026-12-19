import React from 'react';
import { Radio } from 'lucide-react';

export const WeeklyServices: React.FC = () => {
  const services = [
    { day: 'Sunday', name: 'Main Service', time: '10:00 HRS - 12:00 HRS' },
    { day: 'Wednesday', name: 'Midweek Prayer & Word', time: '18:00 HRS - 20:00 HRS' },
    { day: 'Friday', name: 'Youth Service', time: '18:00 HRS - 20:00 HRS' },
  ];

  return (
    <section id="services" className="bg-[#111111] text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Weekly Services</h2>
        <div className="w-12 h-1 bg-[#c81010] mx-auto mb-12 rounded-full" />

        <div className="divide-y divide-white/10 border-t border-b border-white/10 text-sm">
          {services.map((service) => (
            <div
              key={service.day}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-5 px-4 items-center text-center sm:text-left"
            >
              <div className="font-bold text-[#c81010]">{service.day}</div>
              <div className="font-medium text-gray-100 sm:text-center">{service.name}</div>
              <div className="text-gray-300 font-mono text-xs sm:text-right">{service.time}</div>
            </div>
          ))}
        </div>

        {/* Radio / Broadcast Slot inspired by FEA reference */}
        <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-5 py-3.5 text-xs text-gray-300">
          <Radio className="w-4 h-4 text-[#c81010] shrink-0" />
          <span>
            <strong className="text-white">Broadcast / Radio Slot:</strong> Tune in for FEA teaching
            & devotionals (confirm local station schedule in the Contact modal).
          </span>
        </div>
      </div>
    </section>
  );
};