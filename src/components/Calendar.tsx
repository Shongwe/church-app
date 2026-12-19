import React from 'react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import type { EventItem } from '../types';

interface CalendarProps {
  events: EventItem[];
  onRegister: (event: EventItem) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ events, onRegister }) => {
  return (
    <section id="calendar" className="bg-gray-50 py-20 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="hidden sm:block h-0.5 bg-[#c81010] w-24 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#141414] inline-flex items-center gap-2 text-center">
            <CalendarDays className="w-5 h-5 text-[#c81010]" />
            Upcoming Events
          </h2>
          <div className="hidden sm:block h-0.5 bg-[#c81010] w-24 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <article
              key={event.id}
              className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-[#141414] text-white rounded-md px-3 py-2 text-center shrink-0">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#c81010]">
                      {event.month}
                    </span>
                    <span className="block text-xl font-extrabold leading-none mt-0.5">
                      {event.day}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#141414]">{event.title}</h3>
                    <div className="text-xs text-gray-500 mt-1 space-y-0.5">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#c81010]" />
                        {event.location}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#c81010]" />
                        {event.time}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{event.description}</p>
              </div>

              <button
                type="button"
                onClick={() => onRegister(event)}
                className="mt-6 w-full bg-[#141414] hover:bg-[#c81010] text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded transition-colors cursor-pointer"
              >
                Register / RSVP
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};