
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router';
import { FiChevronUp } from 'react-icons/fi';
import HomeHero from './components/HomeHero';
import HomeSearchFilter from './components/HomeSearchFilter';
import LegacySection from './components/LegacySection';
import VideoIntro from './components/VideoIntro';
import ReviewsMarquee from './components/ReviewsMarquee';
import PricingSection from './components/PricingSection';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import SuccessStories from './pages/SuccessStories';
import ProfileEdit from './pages/ProfileEdit';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import Chat from './pages/Chat';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NotificationCenter from './components/NotificationCenter';
import { User, UserRole, SubscriptionTier, Notification, NotificationType } from './types';

const LandingPage: React.FC = () => (
  <div className="overflow-hidden flex flex-col gap-0">
    <HomeHero />
    <section className="relative z-30 -mt-20 md:-mt-32 px-4 mb-20">
      <div className="max-w-7xl mx-auto">
        <HomeSearchFilter />
      </div>
    </section>
    <LegacySection />
    <VideoIntro />
    <ReviewsMarquee />
    <PricingSection />
  </div>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: NotificationType.INTEREST,
      title: 'New Match Interest',
      message: 'Samiya Khan from Sylhet has shown interest in your profile.',
      timestamp: '2 mins ago',
      isRead: false,
      link: '/dashboard'
    }
  ]);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const mockLogin = (role: UserRole, sub: SubscriptionTier) => {
    const user: User = {
      id: '1',
      name: role === UserRole.SYSTEM_MASTER ? 'System Master' : 'Verified Elite User',
      email: 'user@shadigold.com',
      role: role,
      subscription: sub,
      joinedAt: new Date().toISOString(),
      isVerified: true,
      emailVerified: true,
      isAuthorizedByAdmin: true
    };
    setCurrentUser(user);
  };

  const isPremiumOrVip = currentUser?.subscription === SubscriptionTier.PREMIUM || currentUser?.subscription === SubscriptionTier.VIP;

  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-neutral-200 flex flex-col font-sans">
        <Navbar />

        <NotificationCenter 
          isOpen={isNotificationOpen} 
          onClose={() => setIsNotificationOpen(false)}
          notifications={notifications}
          onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))}
          onMarkAllAsRead={() => setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<Auth onLogin={mockLogin} />} />
            <Route path="/dashboard" element={<Dashboard user={currentUser} onOpenNotifications={() => setIsNotificationOpen(true)} />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/stories" element={<SuccessStories />} />
            <Route path="/profile/edit" element={<ProfileEdit user={currentUser} />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/chat" 
              element={isPremiumOrVip ? <Chat user={currentUser} /> : <Navigate to="/pricing" />} 
            />
          </Routes>
        </main>

        <Footer />

        <button 
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 z-50 w-14 h-14 gold-gradient rounded-full flex items-center justify-center text-black shadow-2xl transition-all duration-500 hover:scale-110 ${showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}
        >
          <FiChevronUp size={28} />
        </button>
      </div>
    </Router>
  );
};

export default App;
