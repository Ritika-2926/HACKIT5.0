
import React from 'react';
import {
  standoutPillars,
  storyOverview,
  teaserTaglines
} from '../content/content';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

export const StorySection: React.FC = () => {
  return (
    <section
      id="the-story"
      className="pressbook-paper py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Vintage Madras Film Trade Broadsheet Masthead */}
        <div className="border-t-4 border-b-2 border-[#1A1814] py-3.5 mb-12 flex flex-wrap items-center justify-between gap-4 font-typewriter text-xs tracking-[0.22em] text-[#1A1814] uppercase">
          <span>THE HACKIT 5.0 PRESS BOOK · EDITION V</span>
          <span className="font-display font-bold text-sm text-[#C1121F]">
            {teaserTaglines.englishOpening}
          </span>
          <span>SVCE · DEPT. OF INFORMATION TECHNOLOGY</span>
        </div>

        {/* Main Broadsheet Feature Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left 7 Columns: Editorial Feature Story */}
          <div className="lg:col-span-7 space-y-8">
            <CinemaReveal variant="pop">
              <p className="font-typewriter text-xs tracking-[0.26em] uppercase text-[#C1121F] mb-2">
                THE DIRECTOR’S MANIFESTO · NATIONAL EDITION
              </p>
            </CinemaReveal>

            {/* Two-Column Newspaper Print Copy */}
            <CinemaReveal variant="fade" delayMs={100}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t-2 border-[#1A1814]">
                <p className="font-editorial-serif text-base sm:text-lg text-[#1A1814] leading-relaxed">
                  {storyOverview.leadParagraph}
                </p>

                <div className="space-y-4 sm:border-l sm:border-[#1A1814]/30 sm:pl-6">
                  <p className="font-editorial-serif text-base text-[#1A1814]/90 leading-relaxed">
                    {storyOverview.secondParagraph}
                  </p>
                  <p className="font-typewriter text-xs leading-relaxed text-[#1D2A6B] border-t border-[#1A1814]/25 pt-3">
                    {storyOverview.aitContext}
                  </p>
                </div>
              </div>
            </CinemaReveal>

            {/* Hand-Stamped Production Colophon Strip */}
            <CinemaReveal variant="pop" delayMs={160}>
              <div className="border-t-4 border-b-4 border-double border-[#1A1814] py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block font-typewriter text-[11px] tracking-[0.24em] uppercase text-[#C1121F]">
                    OFFICIAL PRODUCTION FORMAT
                  </span>
                  <p className="font-cinema-serif font-black text-xl sm:text-2xl uppercase text-[#1A1814] mt-0.5">
                    {eventConfig.eventType} · {eventConfig.venue.shortName}
                  </p>
                </div>
                <div className="sm:text-right font-typewriter text-xs tracking-[0.18em] text-[#1A1814] uppercase space-y-1">
                  <p>FORMAT: {eventConfig.durationDisplay}</p>
                  <p className="text-[#C1121F] font-bold">AIT · CSI SVCE · CYBER NOVA</p>
                </div>
              </div>
            </CinemaReveal>
          </div>

          {/* Right 5 Columns: Five Production Pillars Ledger */}
          <div className="lg:col-span-5 lg:border-l-2 lg:border-[#1A1814] lg:pl-10">
            <div className="border-b-2 border-[#1A1814] pb-3 mb-5 flex items-center justify-between">
              <h3 className="mahaan-heading-paper text-[1.62rem] sm:text-[2.025rem]">
                FIVE PILLARS OF THE REEL
              </h3>
              <span className="font-typewriter text-xs tracking-[0.2em] text-[#C1121F]">
                REELS 01–05
              </span>
            </div>

            <div className="divide-y divide-[#1A1814]/35">
              {standoutPillars.map((pillar, index) => (
                <CinemaReveal key={pillar.code} variant="fade" delayMs={index * 70}>
                  <article className="py-4 first:pt-0 last:pb-0">
                    <div className="grid grid-cols-[44px_1fr] items-start gap-3">
                      <span className="mahaan-heading-paper text-[1.97rem] tabular-nums leading-none pt-0.5">
                        0{index + 1}.
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-cinema-serif font-bold text-[1.18rem] sm:text-[1.3125rem] tracking-[0.04em] uppercase text-[#1A1814] leading-snug">
                          {pillar.title}
                        </h4>
                        <p className="font-typewriter text-[11.5px] tracking-[0.18em] uppercase text-[#1D2A6B]">
                          {pillar.subtitle}
                        </p>
                        <p className="font-body text-[0.96rem] text-[#1A1814]/85 leading-relaxed pt-0.5">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </CinemaReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
