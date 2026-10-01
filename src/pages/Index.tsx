// src/pages/Index.tsx
import React, { useState, useEffect } from 'react';
import { WorkshopShell } from '@/components/layout/WorkshopShell';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { ArenaSection } from '@/components/sections/ArenaSection';
import { PracticeSection } from '@/components/sections/PracticeSection';
import { CraftSection } from '@/components/sections/CraftSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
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
      {/* 01: Identity, Narrative & 3D Lattice */}
      <HeroSection isDark={isDark} />

      {/* 02: Workpieces & Deep Case Studies */}
      <WorkSection />

      {/* 03: Competitive Arenas & Hackathon Records */}
      <ArenaSection />

      {/* 04: Algorithmic Practice, Heatmap & Metrics */}
      <PracticeSection />

      {/* 05: Technical Ecosystem & Linked Skills */}
      <CraftSection />

      {/* 06: Trajectory, Internships & Academic Education */}
      <JourneySection />

      {/* 07: Credential Vault & Document Proof */}
      <CredentialsSection />

      {/* 08: Multi-Tier Communication Hub & Dispatch Terminal */}
      <CommunicationHub />
    </WorkshopShell>
  );
};

export default Index;
