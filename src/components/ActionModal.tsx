import React, { useState } from 'react';
import { X, CheckCircle2, MapPin, Clock } from 'lucide-react';
import type { EventItem, ModalType } from '../types';

interface ActionModalProps {
  modalType: ModalType;
  selectedEvent: EventItem | null;
  onClose: () => void;
}

export const ActionModal: React.FC<ActionModalProps> = ({
  modalType,
  selectedEvent,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);

  if (!modalType) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  const titles: Record<Exclude<ModalType, null>, string> = {
      visit: 'Plan Your Visit',
      directions: 'Get Directions',
      register: `Register: ${selectedEvent?.title ?? 'Event'}`,
      contact: 'Contact FEA Gundvwini',
      auth: 'Authentication',
      salvation: 'Salvation'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-[#141414] text-white px-6 py-4 flex items-center justify-between">
          <h3 className="font-bold text-sm tracking-wide">{titles[modalType]}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {modalType === 'directions' ? (
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c81010] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-900">FEA Gundvwini Sanctuary</p>
                  <p>Gundvwini, Manzini Region, Eswatini</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#c81010] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-900">Sunday Main Service</p>
                  <p>10:00 HRS – 12:00 HRS</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Gundvwini+Eswatini"
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider py-3 rounded transition-colors mt-4"
              >
                Open in Google Maps
              </a>
            </div>
          ) : submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <p className="font-bold text-gray-900 mb-1">Thank you!</p>
              <p className="text-xs text-gray-500">Your submission has been received.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Email or Phone Number
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. +268 7600 0000"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                />
              </div>
              {modalType === 'contact' && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="How can we pray for or assist you?"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                  />
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider py-3 rounded transition-colors"
              >
                {modalType === 'register' ? 'Confirm Registration' : 'Submit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};