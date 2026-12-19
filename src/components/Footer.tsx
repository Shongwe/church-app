import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import logo from '../assets/images/logo.jpg';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-gray-300 pt-14 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-sm flex items-center justify-center">
                <img
                  src={logo}
                  alt="FEA Gundvwini Logo"
                  className="w-7 h-7 object-contain"
                />
              </div>
              <span className="font-bold text-white tracking-wider text-sm">
                FEA <span className="text-[#c81010]">GUNDVWINI</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              Spreading the Gospel of Jesus Christ to all creation through worship, discipleship,
              and community outreach.
            </p>
          </div>

          {/* Church Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Church Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
              <a href="#ministries" className="hover:text-[#c81010] transition-colors">
                Men's Ministry
              </a>
              <a href="#ministries" className="hover:text-[#c81010] transition-colors">
                Women's Ministry
              </a>
              <a href="#ministries" className="hover:text-[#c81010] transition-colors">
                Youth Ministry
              </a>
              <a href="#services" className="hover:text-[#c81010] transition-colors">
                Weekly Services
              </a>
              <a href="#projects" className="hover:text-[#c81010] transition-colors">
                Projects & Sermons
              </a>
              <a href="#visit" className="hover:text-[#c81010] transition-colors">
                Location
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-xs text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c81010] shrink-0 mt-0.5" />
                <span>Gundvwini, Manzini Region, Eswatini</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c81010] shrink-0" />
                <span>+268 7600 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c81010] shrink-0" />
                <span>info@feagundvwini.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-500">
          <p>© {new Date().getFullYear()} Free Evangelical Assemblies Gundvwini. All rights reserved.</p>
          <p>Built with faith & community.</p>
        </div>
      </div>
    </footer>
  );
};