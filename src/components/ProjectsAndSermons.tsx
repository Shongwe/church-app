import React from 'react';
import { ArrowRight, Headphones } from 'lucide-react';

interface SermonItem {
  id: string;
  title: string;
  speaker: string;
  duration: string;
  avatar: string;
  audioUrl: string;
}

const SERMONS: SermonItem[] = [
  {
    id: 's1',
    title: "God's Blessings Remain Forever",
    speaker: 'FEA Gundvwini Pulpit',
    duration: '03:22',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
    audioUrl: '',
  },
  {
    id: 's2',
    title: 'Walk in Faith and Obedience',
    speaker: 'FEA Gundvwini Pulpit',
    duration: '04:05',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
    audioUrl: '',
  },
  {
    id: 's3',
    title: 'Holiness',
    speaker: 'FEA Gundvwini Pulpit',
    duration: '03:48',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80',
    audioUrl: '',
  },
];

export const ProjectsAndSermons: React.FC = () => {
  return (
    <section id="projects" className="bg-[#f3f4f6] py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Projects & Progress */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#141414] shrink-0">
              Projects & Progress
            </h2>
            <div className="h-0.5 bg-[#c81010] w-full max-w-xs rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="h-44 bg-gray-200 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
                  alt="Sanctuary Construction Project"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-[#141414] mb-1">Project 10/5</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">
                    Ongoing sanctuary development and community outreach building progress at FEA
                    Gundvwini.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c81010] hover:text-[#a50d0d] cursor-pointer"
                >
                  Read More
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          </div>
        </div>

        {/* Sample Sermons */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#141414] shrink-0 inline-flex items-center gap-2">
              <Headphones className="w-5 h-5 text-[#c81010]" />
              Sample Sermons
            </h2>
            <div className="h-0.5 bg-[#c81010] w-full max-w-xs rounded-full" />
          </div>

          <div className="space-y-4 max-w-2xl">
            {SERMONS.map((sermon) => (
              <div
                key={sermon.id}
                className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <img
                  src={sermon.avatar}
                  alt={sermon.title}
                  className="w-14 h-14 rounded-md object-cover shrink-0 border border-gray-100"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-[#141414] truncate">{sermon.title}</h3>
                  <p className="text-[11px] text-gray-500 mb-2">
                    {sermon.speaker} · {sermon.duration}
                  </p>
                  <audio controls className="w-full h-8" preload="none">
                    {sermon.audioUrl && <source src={sermon.audioUrl} type="audio/mpeg" />}
                    Your browser does not support the audio element.
                  </audio>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};