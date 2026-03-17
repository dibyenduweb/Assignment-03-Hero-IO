import { useEffect, useState } from "react";
import { appsData } from "../data/apps";
import AppCard from "../components/AppCard";
import Loading from "../components/Loading";

export default function Apps() {
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(appsData);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  // Initial page load animation
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Live search with debounce
  useEffect(() => {
    if (loading) return;
    setSearching(true);
    const t = setTimeout(() => {
      const q = search.trim().toLowerCase();
      setFiltered(
        q ? appsData.filter((a) => a.title.toLowerCase().includes(q)) : appsData
      );
      setSearching(false);
    }, 300);
    return () => clearTimeout(t);
  }, [search, loading]);

  if (loading) return <Loading />;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Our All Applications
        </h1>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      {/* Count & Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <p className="font-bold text-gray-900 text-lg">
          ({filtered.length}) Apps Found
        </p>
        <div className="relative w-full sm:w-72">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="search Apps"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
          />
        </div>
      </div>

      {/* Grid or States */}
      {searching ? (
        <div className="flex justify-center py-20">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 border-4 border-purple-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-transparent border-t-purple-600 rounded-full animate-spin"></div>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-7xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No App Found</h3>
          <p className="text-gray-500 text-sm">
            No apps match your search. Try a different keyword.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
