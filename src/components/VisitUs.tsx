import { MapPin } from 'lucide-react';

export const VisitUs = () => {
  const mapsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=-26.597161293569684,31.476771891284415';

  return (
    <section id="visit" className="bg-[#111111] text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Visit Us</h2>
        <div className="w-12 h-1 bg-[#c81010] mx-auto mb-10 rounded-full" />

        {/* Map Container with Red Border */}
        <div className="w-full h-[360px] sm:h-[420px] rounded-md overflow-hidden border-2 border-[#c81010] shadow-lg bg-[#1a1a1a]">
          <iframe
            title="FEA Gundvwini Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7413.921787376402!2d31.476771891284415!3d-26.597161293569684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1eef5acc9bd1154d%3A0x89975dddfb5700e7!2sGundvwini!5e1!3m2!1sen!2s!4v1797707431370!5m2!1sen!2s"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Pill-shaped Get Directions Button */}
        <div className="mt-8">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
};