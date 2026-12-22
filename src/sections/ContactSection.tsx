
import React from 'react';

export const ContactSection: React.FC = () => {
  return (
    <section className="bg-[#040303] text-[#F2ECE1] pt-12 pb-6 px-4 sm:px-6 lg:px-8">

      <div className="max-w-5xl mx-auto text-center">

        {/* Section Heading */}
        <p className="font-typewriter text-xs tracking-[0.35em] text-[#E5A93C] uppercase mb-3">
          NEED ASSISTANCE?
        </p>

        <h2 className="mahaan-heading text-3xl sm:text-4xl mb-3">
          CONTACT US
        </h2>

        <p className="font-cinema-serif text-[#F2ECE1]/65 text-sm sm:text-base mb-6">
          Have questions? Get in touch with our organising team.
        </p>

        {/* Contact Details */}
        <div className="flex flex-col items-center gap-2 font-cinema-serif text-base sm:text-lg tracking-wide">

          <p className="text-[#F2ECE1]">
            HANNAH FELIN M: 7305066339
          </p>

          <p className="text-[#F2ECE1]">
            SHARVESH C M: 6383553774
          </p>

        </div>

        {/* Bottom Divider */}
        <div className="max-w-2xl mx-auto mt-8 border-t border-[#F2ECE1]/20" />

      </div>

    </section>
  );
};
