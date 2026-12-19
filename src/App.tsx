import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Ministries } from './components/Ministries';
import { WeeklyServices } from './components/WeeklyServices';
import { ProjectsAndSermons } from './components/ProjectsAndSermons';
import { Calendar } from './components/Calendar';
import { Announcements } from './components/Announcements';
import { MediaSection } from './components/MediaSection';
import { OfferingSection } from './components/OfferingSection';
import { VisitUs } from './components/VisitUs';
import { Footer } from './components/Footer';
import { ActionModal } from './components/ActionModal';
import { AuthModal } from './components/AuthModal';
import { ChurchSpotlight } from './components/ChurchSpotlight';
import { PortalJumpBar } from './components/PortalJumpBar';
import { AdminDashboard } from './components/AdminDashboard';
import type {
  AnnouncementItem,
  EventItem,
  MediaItem,
  Member,
  ModalType,
} from './types';

const DEFAULT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'a1',
    title: 'Weekly Services Paused',
    body: 'Please note special holiday adjustments to midweek services. Regular schedule resumes soon.',
  },
  {
    id: 'a2',
    title: 'Central Youth Convention',
    body: 'Join the Free Evangelical Assemblies youth gathering for worship, teaching, and fellowship.',
  },
  {
    id: 'a3',
    title: 'Church Wed Prayer',
    body: 'We meet every Wednesday evening for corporate prayer and intercession. All are welcome.',
  },
  {
    id: 'a4',
    title: 'Online Fellowship',
    body: 'Follow our Facebook page for live Sunday streams, devotionals, and weekly updates.',
  },
];

const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'ev-1',
    month: 'DEC',
    day: '25',
    title: 'Christmas Carol & Word Service',
    location: 'FEA Gundvwini Sanctuary',
    time: '09:00 SAST',
    description: 'Celebrate the birth of Christ with worship, scripture readings, and fellowship.',
  },
  {
    id: 'ev-2',
    month: 'JAN',
    day: '01',
    title: 'Crossover & Covenant Prayer',
    location: 'FEA Gundvwini Sanctuary',
    time: '10:00 SAST',
    description: 'Dedicate the new year to God with prayer, thanksgiving, and vision.',
  },
];

const DEFAULT_MEDIA: MediaItem[] = [
  {
    id: 'med-1',
    title: 'Walking in Covenant Faith',
    speakerOrCategory: 'Sunday Word',
    dateLabel: 'December 2026',
    summary: 'A foundational message on trusting God through every season.',
  },
];

export function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [currentMember, setCurrentMember] = useState<Member | null>(() => {
    const saved = localStorage.getItem('fea_member');
    if (!saved) return null;
    try {
      const parsed = JSON.parse(saved) as Partial<Member>;
      if (!parsed.email || !parsed.fullName) return null;
      return {
        fullName: parsed.fullName,
        email: parsed.email,
        phone: parsed.phone,
        role: parsed.role === 'admin' ? 'admin' : 'member',
      };
    } catch {
      return null;
    }
  });

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() => {
    const saved = localStorage.getItem('fea_announcements');
    if (!saved) return DEFAULT_ANNOUNCEMENTS;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_ANNOUNCEMENTS;
    } catch {
      return DEFAULT_ANNOUNCEMENTS;
    }
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('fea_events');
    if (!saved) return DEFAULT_EVENTS;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_EVENTS;
    } catch {
      return DEFAULT_EVENTS;
    }
  });

  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('fea_media');
    if (!saved) return DEFAULT_MEDIA;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_MEDIA;
    } catch {
      return DEFAULT_MEDIA;
    }
  });

  const handleRegister = (event: EventItem) => {
    setSelectedEvent(event);
    setModalType('register');
  };

  const handleLogout = () => {
    localStorage.removeItem('fea_member');
    setCurrentMember(null);
  };

  const handleAddAnnouncement = (title: string, body: string) => {
    const next: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title,
      body,
      createdAt: new Date().toLocaleDateString(),
    };
    const updated = [next, ...announcements];
    setAnnouncements(updated);
    localStorage.setItem('fea_announcements', JSON.stringify(updated));
  };

  const handleDeleteAnnouncement = (id: string) => {
    const updated = announcements.filter((item) => item.id !== id);
    setAnnouncements(updated);
    localStorage.setItem('fea_announcements', JSON.stringify(updated));
  };

  const handleAddEvent = (event: Omit<EventItem, 'id'>) => {
    const updated = [{ ...event, id: `ev-${Date.now()}` }, ...events];
    setEvents(updated);
    localStorage.setItem('fea_events', JSON.stringify(updated));
  };

  const handleDeleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    localStorage.setItem('fea_events', JSON.stringify(updated));
  };

  const handleAddMedia = (item: Omit<MediaItem, 'id'>) => {
    const updated = [{ ...item, id: `med-${Date.now()}` }, ...mediaItems];
    setMediaItems(updated);
    localStorage.setItem('fea_media', JSON.stringify(updated));
  };

  const handleDeleteMedia = (id: string) => {
    const updated = mediaItems.filter((m) => m.id !== id);
    setMediaItems(updated);
    localStorage.setItem('fea_media', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <Navbar
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onOpenModal={(type) => setModalType(type)}
        currentMember={currentMember}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />
      <main className="flex-grow">
        {currentMember ? (
          <>
            <PortalJumpBar currentMember={currentMember} />
            <Announcements announcements={announcements} />
            <AdminDashboard
              currentMember={currentMember}
              announcements={announcements}
              onAddAnnouncement={handleAddAnnouncement}
              onDeleteAnnouncement={handleDeleteAnnouncement}
              events={events}
              onAddEvent={handleAddEvent}
              onDeleteEvent={handleDeleteEvent}
              mediaItems={mediaItems}
              onAddMedia={handleAddMedia}
              onDeleteMedia={handleDeleteMedia}
            />
            <OfferingSection
              key={currentMember.email}
              currentMember={currentMember}
              onOpenAuth={() => setIsAuthOpen(true)}
            />
            <Calendar events={events} onRegister={handleRegister} />
            <MediaSection mediaItems={mediaItems} />
          </>
        ) : (
          <>
            <Hero onOpenModal={(type) => setModalType(type)} />
            <About />
            <Announcements announcements={announcements} />
            <ChurchSpotlight onOpenModal={(type) => setModalType(type)} />
            <Ministries />
            <WeeklyServices />
            <ProjectsAndSermons />
            <Calendar events={events} onRegister={handleRegister} />
            <MediaSection mediaItems={mediaItems} />
            <OfferingSection
              key="guest"
              currentMember={null}
              onOpenAuth={() => setIsAuthOpen(true)}
            />
            <VisitUs />
          </>
        )}
      </main>
      <Footer />

      <ActionModal
        modalType={modalType}
        selectedEvent={selectedEvent}
        onClose={() => {
          setModalType(null);
          setSelectedEvent(null);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(member) => setCurrentMember(member)}
      />
    </div>
  );
}

export default App;