import React from 'react';
import { Users, Sparkles, Music } from 'lucide-react';

export const Ministries: React.FC = () => {
  const ministries = [
    {
      icon: <Users className="w-8 h-8 text-indigo-700" />,
      title: "Men's Fellowship",
      desc: 'Building Godly men, fathers, and leaders through prayer and fellowship.',
    },
    {
      icon: <Sparkles className="w-8 h-8 text-amber-500" />,
      title: "Women's Ministry",
      desc: 'Empowering women to grow in faith and serve their families and community.',
    },
    {
      icon: <Music className="w-8 h-8 text-rose-500" />,
      title: 'Youth Ministry',
      desc: 'Equipping the next generation with the Word of God and purpose.',
    },
  ];

  return (
    <section id="ministries" className="bg-[#f3f4f6] py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#141414] mb-2">Our Ministries</h2>
        <div className="w-12 h-1 bg-[#c81010] mx-auto mb-12 rounded-full" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ministries.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-md border-t-4 border-t-[#c81010] shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col items-center text-center"
            >
              <div className="mb-4 p-3 rounded-full bg-gray-50">{item.icon}</div>
              <h3 className="font-bold text-base text-gray-900 mb-2">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};