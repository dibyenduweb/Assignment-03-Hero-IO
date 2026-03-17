import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { appsData } from "../data/apps";
import AppCard from "../components/AppCard";
import Loading from "../components/Loading";

function formatNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return String(n);
}

const totalDownloads = appsData.reduce((s, a) => s + a.downloads, 0);
const totalReviews = appsData.reduce((s, a) => s + a.reviews, 0);
const totalApps = appsData.length;

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <Loading />;

  const topApps = appsData.slice(0, 8);

  return (
    <div>
      {/* ===== BANNER ===== */}
      <section className="bg-gray-50 pt-14 pb-0 text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
          We Build
        </h1>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
          <span className="text-purple-600">Productive</span>{" "}
          <span className="text-gray-900">Apps</span>
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base mb-6 leading-relaxed">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
          <br className="hidden sm:block" />
          Our goal is to turn your ideas into digital experiences that truly make an impact.
        </p>

        {/* Store Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors shadow-sm"
          >
            {/* Google Play icon */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M3.18 1.03C2.49 1.42 2 2.17 2 3.08v17.84c0 .91.49 1.66 1.18 2.05l.1.05 9.99-9.99v-.23L3.28.98l-.1.05z" fill="#EA4335" />
              <path d="M16.38 14.1l-3.33-3.33v-.23l3.33-3.33.08.04 3.95 2.24c1.13.64 1.13 1.68 0 2.32l-3.95 2.24-.08.05z" fill="#FBBC05" />
              <path d="M16.46 14.05L13.1 10.7 3.18 20.62c.37.4.95.43 1.6.07l11.68-6.64" fill="#34A853" />
              <path d="M16.46 7.35L4.78.71C4.13.35 3.55.38 3.18.78L13.1 10.7l3.36-3.35z" fill="#4285F4" />
            </svg>
            Google Play
          </a>
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors shadow-sm"
          >
            {/* App Store icon */}
            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            App Store
          </a>
        </div>

        {/* Phone Mockup */}
        <div className="relative max-w-xs mx-auto select-none">
          {/* Floating app icons */}
          <div className="absolute left-0 top-12 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="absolute left-4 bottom-10 w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728M9 10a3 3 0 106 0 3 3 0 00-6 0z" />
            </svg>
          </div>
          <div className="absolute right-0 top-8 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
            </svg>
          </div>
          <div className="absolute right-4 bottom-16 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div className="absolute right-0 bottom-4 w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>

          {/* Phone */}
          <div className="mx-auto w-52 bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl border-4 border-gray-800">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-[2rem] overflow-hidden h-80 flex flex-col p-3">
              {/* Phone header */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-xs font-semibold">All Courses</span>
                <div className="flex items-center gap-1">
                  <span className="bg-yellow-500 text-gray-900 text-xs font-bold px-1.5 py-0.5 rounded">PRO</span>
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                    </svg>
                    345
                  </span>
                </div>
              </div>
              {/* Tabs */}
              <div className="flex gap-2 mb-3">
                <span className="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full">Regular Course</span>
                <span className="text-gray-400 text-xs px-2 py-0.5">Video Course</span>
              </div>
              <p className="text-white text-xs font-medium mb-2">Chose your Course</p>
              {/* Card 1 */}
              <div className="bg-gradient-to-r from-purple-700 to-purple-500 rounded-xl p-2.5 mb-2">
                <p className="text-white text-xs font-semibold">Complete Web development</p>
                <p className="text-purple-200 text-xs">203 Lesson</p>
                <div className="mt-1.5 bg-purple-900 rounded-full h-1">
                  <div className="bg-yellow-400 h-1 rounded-full w-1/3"></div>
                </div>
                <p className="text-purple-200 text-xs mt-0.5">32%</p>
              </div>
              {/* Card 2 */}
              <div className="bg-orange-500 rounded-xl p-2.5">
                <p className="text-white text-xs font-semibold">Python Programming 🐍</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="bg-purple-600 py-12 px-4 text-white text-center mt-0">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">Trusted By Millions, Built For You</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p className="text-sm text-purple-200 mb-1">Total Downloads</p>
            <p className="text-4xl font-extrabold">{formatNum(totalDownloads)}</p>
            <p className="text-xs text-purple-300 mt-1">21% More Than Last Month</p>
          </div>
          <div>
            <p className="text-sm text-purple-200 mb-1">Total Reviews</p>
            <p className="text-4xl font-extrabold">{formatNum(totalReviews)}</p>
            <p className="text-xs text-purple-300 mt-1">46% More Than Last Month</p>
          </div>
          <div>
            <p className="text-sm text-purple-200 mb-1">Active Apps</p>
            <p className="text-4xl font-extrabold">{totalApps}+</p>
            <p className="text-xs text-purple-300 mt-1">31 More Will Launch</p>
          </div>
        </div>
      </section>

      {/* ===== TOP APPS ===== */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">Trending Apps</h2>
            <p className="text-gray-500 text-sm mt-1">
              Explore All Trending Apps on the Market developed by us
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {topApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>

          {/* Show All */}
          <div className="text-center">
            <button
              onClick={() => navigate("/apps")}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-2.5 rounded-lg transition-colors"
            >
              Show All
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
