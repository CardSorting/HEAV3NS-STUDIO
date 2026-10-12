'use client';

/**
 * [LAYER: UI] Master Behind the Scenes Experience for Stakeholders, Investors, GPs & Institutional Builders.
 */

import React, { useState } from 'react';
import './about-stakeholder.css';
import { type InfographicAsset } from '../../domain/operating-principles';
import { AboutExecutiveHero } from './AboutExecutiveHero';
import { AboutInfographicsGallery } from './AboutInfographicsGallery';
import { AboutOperatingPrinciples } from './AboutOperatingPrinciples';
import { AboutInstitutionalArchitecture } from './AboutInstitutionalArchitecture';
import { AboutPracticeCycle } from './AboutPracticeCycle';
import { AboutStakeholderDoctrine } from './AboutStakeholderDoctrine';
import { AboutRoadmapCockpit } from './AboutRoadmapCockpit';
import { AboutInfographicLightbox } from './AboutInfographicLightbox';

interface AboutBehindTheScenesClientProps {
  onJumpSection: (sectionId: string) => void;
}

export function AboutBehindTheScenesClient({ onJumpSection }: AboutBehindTheScenesClientProps) {
  const [activeLightboxAsset, setActiveLightboxAsset] = useState<InfographicAsset | null>(null);

  const handleInspectInfographic = (asset: InfographicAsset) => {
    setActiveLightboxAsset(asset);
  };

  const handleCloseLightbox = () => {
    setActiveLightboxAsset(null);
  };

  return (
    <div className="bts-surface">
      {/* 1. Executive Briefing Hero */}
      <AboutExecutiveHero onJump={onJumpSection} />

      {/* 2. Canonical Infographics Gallery (4 Blueprints) */}
      <AboutInfographicsGallery onInspect={handleInspectInfographic} />

      {/* 3. The Five Operating Principles Deep-Dive */}
      <AboutOperatingPrinciples onInspectInfographic={handleInspectInfographic} />

      {/* 4. Institutional Architecture: 9-Layer Cognitive Stack */}
      <AboutInstitutionalArchitecture onInspectInfographic={handleInspectInfographic} />

      {/* 5. The Heav3ns Practice & 6-Move Operating Cycle */}
      <AboutPracticeCycle onInspectInfographic={handleInspectInfographic} />

      {/* 6. Stakeholder, Investor & GP Covenant (Capital & Governance Model) */}
      <AboutStakeholderDoctrine />

      {/* 7. Institutional Strategic Roadmap (Horizons 1, 2, 3) */}
      <AboutRoadmapCockpit />

      {/* Fullscreen High-Resolution Lightbox 2.0 Modal with Carousel & Deep Zoom */}
      <AboutInfographicLightbox
        asset={activeLightboxAsset}
        onClose={handleCloseLightbox}
        onSelectAsset={setActiveLightboxAsset}
      />
    </div>
  );
}
