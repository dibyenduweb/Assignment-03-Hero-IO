import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Loading from "../components/Loading";
import toast from "react-hot-toast";

function formatNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(0) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return String(n);
}

function getInstalled() {
  try {
    return JSON.parse(localStorage.getItem("heroio_installed") || "[]");
  } catch {
    return [];
  }
}

export default function Installation() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [apps, setApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      setApps(getInstalled());
      setLoading(false);
    }, 700);
    return () => clearTimeout(t);
  }, []);

  const handleUninstall = (appId) => {
    const updated = apps.filter((a) => a.id !== appId);
    localStorage.setItem("heroio_installed", JSON.stringify(updated));
    setApps(updated);
    toast.success("🗑️ App uninstalled successfully!");
  };

  const handleSort = (e) => {
    const val = e.target.value;
    setSortOrder(val);
    if (val === "high-low") {
      setApps((prev) => [...prev].sort((a, b) => b.downloads - a.downloads));
    } else if (val === "low-high") {
      setApps((prev) => [...prev].sort((a, b) => a.downloads - b.downloads));
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Your Installed Apps
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      {/* Count & Sort */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <p className="font-bold text-gray-900 text-lg">
          {apps.length} Apps Found
        </p>
        <div className="relative">
          <select
            value={sortOrder}
            onChange={handleSort}
            className="appearance-none border border-gray-300 bg-white text-gray-700 text-sm rounded-lg px-4 py-2 pr-9 focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer"
          >
            <option value="">Sort By Size</option>
            <option value="high-low">High-Low</option>
            <option value="low-high">Low-High</option>
          </select>
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Apps List */}
      {apps.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-7xl mb-4">📱</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Apps Installed</h3>
          <p className="text-gray-500 text-sm mb-6">
            You haven&apos;t installed any apps yet. Browse and install some!
          </p>
          <button
            onClick={() => navigate("/apps")}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Browse Apps
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map((app) => (
            <div
              key={app.id}
              className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div
                className="w-14 h-14 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer"
                onClick={() => navigate(`/apps/${app.id}`)}
              >
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div
                className="flex-1 min-w-0 cursor-pointer"
                onClick={() => navigate(`/apps/${app.id}`)}
              >
                <h3 className="font-semibold text-gray-900 text-sm truncate">
                  {app.title}
                </h3>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  {/* Downloads */}
                  <div className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span className="text-xs text-teal-600 font-semibold">
                      {formatNum(app.downloads)}
                    </span>
                  </div>
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs text-orange-500 font-semibold">
                      {app.ratingAvg}
                    </span>
                  </div>
                  {/* Size */}
                  <span className="text-xs text-gray-500">{app.size} MB</span>
                </div>
              </div>

              {/* Uninstall */}
              <button
                onClick={() => handleUninstall(app.id)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex-shrink-0"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
