// src/pages/Index.tsx
import React, { useState, useEffect } from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { ArenaSection } from '@/components/sections/ArenaSection';
import { CodingActivitySection } from '@/components/sections/CodingActivitySection';
import { CodingStreakSection } from '@/components/sections/CodingStreakSection';
import { CraftSection } from '@/components/sections/CraftSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { OpenSourceSection } from '@/components/sections/OpenSourceSection';
import { CommunicationHub } from '@/components/sections/CommunicationHub';

const Index: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <WorkshopShell>
      {/* 01: Hero / Narrative */}
      <HeroSection isDark={isDark} />

      {/* 02: Selected Work & Deep Case Studies */}
      <WorkSection />

      {/* 03: Competitive Arenas & Hackathon Honors */}
      <ArenaSection />

      {/* 04: Coding Activity — 16-Week Heatmap Matrix */}
      <CodingActivitySection />

      {/* 05: Coding Streak — Circular Endurance & Consistency Pulse */}
      <CodingStreakSection />

      {/* 06: Technical Arsenal & Linked Skills */}
      <CraftSection />

      {/* 07: Professional Trajectory, Internships & Education */}
      <JourneySection />

      {/* 08: Credential Vault & Document Proof */}
      <CredentialsSection />

      {/* 09: Open Source — Upstream Community Contributions */}
      <OpenSourceSection />

      {/* 10: Communication Hub & Direct Transmission Terminal */}
      <CommunicationHub />
    </WorkshopShell>
  );
};

export default Index;
