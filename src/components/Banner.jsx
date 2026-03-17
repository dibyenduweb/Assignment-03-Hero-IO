import React from 'react';
import hero from "../assets/images/hero.png";
import googlePlayBadge from "../assets/images/playstore.png";
import appStoreBadge from "../assets/images/apple.png";

export default function Banner() {
  return (
    <section className="bg-gray-50 pt-14 pb-0 text-center px-4">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
        We Build
      </h1>
      <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
        <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">Productive</span>
        <span className="text-[#001931]">Apps</span>
      </h1>
      <p className="text-gray-500 max-w-3xl mx-auto text-sm sm:text-base mb-8 leading-relaxed">
        At HERO.IO , we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting.
        Our goal is to turn your ideas into digital experiences that truly make an impact.
      </p>

      {/* Store Buttons */}
      <div className="flex items-center justify-center gap-3 mb-12">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md px-4 py-2.5 rounded-lg transition-all duration-200 active:scale-95 active:translate-y-0.5"
        >
          <img
            src={googlePlayBadge}
            alt="Google Play"
            className="h-6 w-auto"
          />
          <span className="text-gray-700 font-medium text-sm">Google Play</span>
        </a>
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md px-4 py-2.5 rounded-lg transition-all duration-200 active:scale-95 active:translate-y-0.5"
        >
          <img
            src={appStoreBadge}
            alt="App Store"
            className="h-6 w-auto"
          />
          <span className="text-gray-700 font-medium text-sm">App Store</span>
        </a>
      </div>

      {/* Phone Image */}
      <div className="relative max-w-4xl mx-auto">
        <img
          src={hero}
          alt="HERO.IO App Interface"
          className="w-full max-w-3xl mx-auto drop-shadow-2xl"
        />
      </div>
    </section>
  );
}