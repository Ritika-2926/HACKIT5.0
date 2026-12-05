
import React from 'react';
import { keyObjectives } from '../content/content';
import { CinemaReveal } from '../components/CinemaReveal';

export const ObjectivesSection: React.FC = () => {
  return (
    <section
      id="objectives"
      className="pressbook-paper py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pt-12 border-t-4 border-double border-[#1A1814]">
          <CinemaReveal variant="pop">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#1A1814]">
              <div>
                <p className="font-typewriter text-xs tracking-[0.25em] uppercase text-[#C1121F] mb-1.5">
                  OFFICIAL MANDATE · DEPARTMENT OF INFORMATION TECHNOLOGY
                </p>
                <h2 className="mahaan-heading-paper text-4xl sm:text-5xl">
                  SIX OBJECTIVES OF THE MARATHON
                </h2>
              </div>
              <p className="font-typewriter text-xs tracking-[0.18em] text-[#1A1814]/75 uppercase">
                ARCHIVAL PROPOSAL LEDGER
              </p>
            </div>
          </CinemaReveal>

          <div className="divide-y-2 divide-[#1A1814]">
            {keyObjectives.map((obj, idx) => (
              <CinemaReveal
                key={obj.number}
                variant="fade"
                delayMs={idx * 60}
              >
                <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                  <div className="md:col-span-2 flex items-baseline gap-3">
                    <span className="mahaan-heading-paper text-3xl sm:text-4xl tabular-nums">
                      {obj.number}
                    </span>
                    <span className="font-typewriter text-[11px] tracking-[0.18em] text-[#C1121F] uppercase">
                      {obj.reelCode.split('·')[0]}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-cinema-serif font-black text-xl sm:text-2xl tracking-[0.04em] uppercase text-[#1A1814]">
                      {obj.title}
                    </h3>
                  </div>

                  <div className="md:col-span-6">
                    <p className="font-editorial-serif text-base sm:text-lg text-[#1A1814]/90 leading-relaxed">
                      {obj.description}
                    </p>
                  </div>
                </div>
              </CinemaReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
