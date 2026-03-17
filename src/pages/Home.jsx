import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { appsData } from "../data/apps";
import AppCard from "../components/AppCard";
import Loading from "../components/Loading";
import Banner from "../components/Banner";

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
      {/* Banner Component */}
      <Banner />

      {/* STATS SECTION */}
      <section className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-12 px-4 text-white text-center mt-0">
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

      {/* TOP APPS */}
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