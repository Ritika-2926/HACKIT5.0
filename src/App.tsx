
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

//import { FAQSection } from './sections/FAQSection';
import { cinemaSound } from './utils/sound';

import { OpeningSequence } from './components/OpeningSequence';
import { CinematicFxLayer } from './components/CinematicFxLayer';
import { FilmReelDivider } from './components/FilmReelDivider';
import { Navbar } from './components/Navbar';

import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { ObjectivesSection } from './sections/ObjectivesSection';
import { StorySection } from './sections/StorySection';
import { CertificationAndClapboardSection } from './sections/CertificationAndClapboardSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { StoryboardTimelineSection } from './sections/StoryboardTimelineSection';
import { OrganisersSection } from './sections/OrganisersSection';
import { VenueAndSponsorsSection } from './sections/VenueAndSponsorsSection';
import { FooterCredits } from './sections/FooterCredits';

import {
  ProblemStatementsArena,
  ProblemStatement,
} from './sections/ProblemStatementsArena';

export default function App() {
  const [showTrailerIntro, setShowTrailerIntro] = useState<boolean>(true);

  const [selectedProblem, setSelectedProblem] =
    useState<ProblemStatement | null>(null);

  // Hero Register button navigates to Problem Statements.
  const handleHeroRegisterClick = () => {
    cinemaSound.playProjectorClick();

    document.getElementById('problem-statements')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  // Continue after selecting a problem statement.
  // Continue after selecting a problem statement.
const handleProblemContinue = () => {
  if (!selectedProblem) return;

  cinemaSound.playProjectorClick();

  document.getElementById('timeline')?.scrollIntoView({
    behavior: 'smooth',
  });
};

  return (
    <div className="min-h-screen bg-[#050404] text-[#F6EFE3] relative">

      {/* Opening Animation */}
      {showTrailerIntro && (
        <OpeningSequence
          onComplete={() => setShowTrailerIntro(false)}
        />
      )}

      {/* Cinematic Effects */}
      <CinematicFxLayer />

      {/* Navigation */}
      <Navbar />

      <main>

        {/* Hero Section */}
        <HeroSection
          onRegisterClick={handleHeroRegisterClick}
        />

        {/* Objectives */}
        <ObjectivesSection />

        <FilmReelDivider
          reelLabel="REEL 01 · THE DIRECTOR'S MANIFESTO"
        />

        {/* Story */}
        <StorySection />

        {/* Problem Statements */}
        <ProblemStatementsArena
          selectedProblem={selectedProblem}
          onSelect={setSelectedProblem}
          onContinue={handleProblemContinue}
        />

        <FilmReelDivider
          reelLabel="REEL 03 · THE SIX-ACT SHOOTING SCRIPT"
        />

        {/* Timeline */}
        <StoryboardTimelineSection />

        <FilmReelDivider
          reelLabel="REEL 01 · THE DIRECTOR'S MANIFESTO"
        />

        {/* Certification */}
        <CertificationAndClapboardSection />

        {/* Experience */}
        <ExperienceSection />

        {/* Venue and Sponsors */}
        <VenueAndSponsorsSection />

        {/* Selected Problem Statement */}
        {selectedProblem && (
          <div className="bg-[#100B07] border-y border-[#E5A93C]/30 px-5 py-5 text-center">

            <p className="font-typewriter text-xs uppercase tracking-widest text-[#E5A93C]">
              Your selected challenge
            </p>

            <p className="font-cinema-serif text-lg mt-2">
              {selectedProblem.id} · {selectedProblem.title}
            </p>

          </div>
        )}

        {/* Organisers */}
        <OrganisersSection />

        {/* Contact Us */}
        <ContactSection />

        

      </main>

      {/* Footer */}
      <FooterCredits />

    </div>
  );
}
