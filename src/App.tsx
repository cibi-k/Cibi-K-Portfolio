import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

import { ThemeProvider } from '@/contexts/ThemeContext';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { SeoHead } from '@/components/layout/SeoHead';
import { SiteLayout } from '@/layouts/SiteLayout';
import { EntryPreloader } from '@/components/ui/EntryPreloader';
import { WEB_LOGO_URL } from '@/lib/webLogo';
import { saveResumeSpot } from '@/lib/resumeSpot';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ResearchPage } from './pages/ResearchPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { ContactPage } from './pages/ContactPage';
import { LinksPage } from './pages/LinksPage';
import { SitemapPage } from './pages/SitemapPage';
import { NotFoundAndOfflinePage } from './pages/NotFoundAndOfflinePage';

const queryClient = new QueryClient();

const ResumeSpotTracker = ({ isOffline }: { isOffline: boolean }) => {
  const location = useLocation();

  useEffect(() => {
    if (isOffline) return;
    saveResumeSpot(location.pathname, location.search, window.scrollY);
  }, [location.pathname, location.search, isOffline]);

  useEffect(() => {
    if (isOffline) return;
    let timer: number | undefined;
    const onScroll = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        saveResumeSpot(location.pathname, location.search, window.scrollY);
      }, 150);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer) window.clearTimeout(timer);
    };
  }, [location.pathname, location.search, isOffline]);

  return null;
};

const App = () => {
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const iconLink = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (iconLink) iconLink.href = WEB_LOGO_URL;
    const appleLink = document.querySelector<HTMLLinkElement>("link[rel='apple-touch-icon']");
    if (appleLink) appleLink.href = WEB_LOGO_URL;
  }, []);

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          <EntryPreloader />
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <SeoHead />
            <ResumeSpotTracker isOffline={isOffline} />
            <SiteLayout>
              {isOffline ? (
                <NotFoundAndOfflinePage
                  onResumeOnline={() => setIsOffline(false)}
                />
              ) : (
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
                  <Route path="/research" element={<ResearchPage />} />
                  <Route path="/achievements" element={<AchievementsPage />} />
                  <Route path="/certificates" element={<CertificatesPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/links" element={<LinksPage />} />
                  <Route path="/sitemap" element={<SitemapPage />} />
                  <Route path="*" element={<NotFoundAndOfflinePage />} />
                </Routes>
              )}
            </SiteLayout>
          </BrowserRouter>
        </TooltipProvider>
      </MotionConfig>
    </ThemeProvider>
  </QueryClientProvider>
  );
};

export default App;
