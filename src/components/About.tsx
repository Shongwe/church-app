import React from 'react';
import { Heart, ShieldCheck, Users, BookOpen, Church, Sparkles } from 'lucide-react';
import type { DoctrineItem } from '../types';

const DOCTRINE: DoctrineItem[] = [
  {
    title: 'The Triune God',
    scripture: 'Matthew 28:19 · 2 Corinthians 13:14',
    summary:
      'We believe in one God eternally existing in three co-equal persons: Father, Son, and Holy Spirit.',
  },
  {
    title: 'The Church',
    scripture: 'Ephesians 1:22–23 · Acts 2:42–47',
    summary:
      'The body of believers redeemed by Jesus Christ, gathered for worship, fellowship, sound teaching, and mission.',
  },
  {
    title: 'Divine Healing',
    scripture: 'James 5:14–15 · 1 Peter 2:24',
    summary:
      'We believe healing and restoration are part of the ministry of Christ through prayer and faith.',
  },
];

export const About: React.FC = () => {
  const coreValues = [
    {
      icon: <Users className="w-4 h-4 text-amber-500" />,
      title: 'Unity',
      desc: 'Working together in love to build the Kingdom.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-slate-600" />,
      title: 'Integrity',
      desc: 'Living by godly principles in all we do.',
    },
    {
      icon: <Heart className="w-4 h-4 text-rose-500" />,
      title: 'Caring',
      desc: 'Serving members with love, compassion, and hospitality.',
    },
    {
      icon: <BookOpen className="w-4 h-4 text-blue-600" />,
      title: 'Sound Doctrine',
      desc: 'Commitment to the true and inerrant Word of God.',
    },
  ];

  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          <div>
            <h2 className="text-[#c81010] font-bold text-lg mb-3">Our Vision</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              To spread the gospel of Jesus Christ in Gundvwini through preaching and exemplary
              living. We aspire to be an effective community ministry, fostering strong family
              values.
            </p>
          </div>
          <div>
            <h2 className="text-[#c81010] font-bold text-lg mb-3">Our Mission</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              The Free Evangelical Assemblies exists to serve as an instrument for raising mature
              disciples of Jesus Christ by providing the deepest foundation and equipping believers
              for ministry.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-8">
          <h3 className="text-[#c81010] font-bold text-base">Our Core Values</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="bg-white border border-gray-100 border-l-4 border-l-[#141414] rounded-md p-5 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="flex items-center justify-center gap-1.5 mb-2">
                {value.icon}
                <h4 className="font-bold text-sm text-gray-900">{value.title}</h4>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>

        {/* Articles of Faith (from FEA reference) */}
        <div className="border-t border-gray-200 pt-14">
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-[#141414] mb-2">
              Articles of Faith
            </h3>
            <div className="w-12 h-1 bg-[#c81010] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOCTRINE.map((item, idx) => (
              <div
                key={item.title}
                className="bg-gray-50 border border-gray-200/80 rounded-lg p-6 text-center hover:border-[#c81010]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#c81010]/10 text-[#c81010] flex items-center justify-center mx-auto mb-4">
                  {idx === 0 && <BookOpen className="w-5 h-5" />}
                  {idx === 1 && <Church className="w-5 h-5" />}
                  {idx === 2 && <Sparkles className="w-5 h-5" />}
                </div>
                <h4 className="font-bold text-sm uppercase tracking-wide text-[#141414] mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] font-medium text-[#c81010] mb-3">{item.scripture}</p>
                <p className="text-xs text-gray-600 leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};