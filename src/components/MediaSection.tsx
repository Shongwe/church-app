import React from 'react';
import { ExternalLink, PlayCircle, Video } from 'lucide-react';
import type { MediaItem } from '../types';

interface MediaSectionProps {
  mediaItems: MediaItem[];
}

export const MediaSection: React.FC<MediaSectionProps> = ({ mediaItems }) => {
  return (
    <section id="media" className="bg-[#141414] text-white py-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="hidden sm:block h-0.5 bg-[#c81010] w-24 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold inline-flex items-center gap-2 text-center">
            <Video className="w-5 h-5 text-[#c81010]" />
            Media &amp; Sermons
          </h2>
          <div className="hidden sm:block h-0.5 bg-[#c81010] w-24 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#1c1c1c] border border-white/10 rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#ff6b6b]">
                    <PlayCircle className="w-3.5 h-3.5" />
                    {item.speakerOrCategory}
                  </span>
                  <span className="text-gray-400">{item.dateLabel}</span>
                </div>
                <h3 className="font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{item.summary}</p>
              </div>

              {item.mediaUrl && (
                <a
                  href={item.mediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:underline"
                >
                  Watch / Open Link
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};