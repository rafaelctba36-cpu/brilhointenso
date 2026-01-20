import React from 'react';

export const TimeLogo = () => (
  <div className="flex flex-col items-center">
    <div className="font-serif text-4xl tracking-tighter text-[#E90202]">TIME<span className="text-black font-sans font-normal ml-1 text-3xl">100</span></div>
  </div>
);

export const LinkedInLogo = () => (
  <div className="flex items-center gap-2 text-[#0A66C2]">
    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
    <span className="font-sans font-bold text-xl text-gray-800">2025</span>
  </div>
);

export const FastCompanyLogo = () => (
  <div className="flex flex-col items-center text-black">
    <div className="font-serif italic font-bold text-2xl tracking-tight">FAST COMPANY</div>
    {/* Simplified logo representation */}
  </div>
);

export const OpalLogo = () => (
  <div className="text-emerald-800 font-serif text-3xl italic">
    Opal <span className="text-sm font-sans not-italic text-emerald-900 block text-center mt-1">Daily</span>
  </div>
);