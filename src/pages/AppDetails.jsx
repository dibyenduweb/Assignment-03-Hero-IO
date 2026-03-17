import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { appsData } from "../data/apps";
import Loading from "../components/Loading";
import toast from "react-hot-toast";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function formatNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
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

// App Not Found component
function AppNotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 bg-gray-50">
      {/* Cat illustration */}
      <div className="mb-8">
        <div className="relative w-72 h-64 mx-auto flex items-center justify-center">
          {/* Yellow blob background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-56 h-56 bg-yellow-100 rounded-full opacity-80"></div>
          </div>
          {/* Cat + laptop SVG placeholder */}
          <div className="relative z-10 text-center">
            <div className="bg-orange-500 rounded-lg px-6 py-3 mb-2 shadow-lg">
              <p className="text-white font-extrabold text-2xl leading-none">NOT</p>
              <p className="text-white font-extrabold text-2xl leading-none">FOUND</p>
            </div>
            <div className="text-7xl mt-2">😾</div>
          </div>
          {/* Purple smoke wisps */}
          <div className="absolute top-4 left-8 text-purple-400 text-3xl opacity-60">〜</div>
          <div className="absolute top-4 right-8 text-purple-400 text-3xl opacity-60">〜</div>
        </div>
      </div>

      <h2 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
        OPPS!! APP NOT FOUND
      </h2>
      <p className="text-gray-500 text-sm mb-8 text-center max-w-sm">
        The App you are requesting is not found on our system. please try another apps
      </p>
      <button
        onClick={() => navigate(-1)}
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
      >
        Go Back!
      </button>
    </div>
  );
}

export default function AppDetails() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [installed, setInstalled] = useState(false);

  const app = appsData.find((a) => a.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, [id]);

  useEffect(() => {
    if (app) {
      const list = getInstalled();
      setInstalled(list.some((i) => i.id === app.id));
    }
  }, [app]);

  if (loading) return <Loading />;
  if (!app) return <AppNotFound />;

  const handleInstall = () => {
    const list = getInstalled();
    if (!list.some((i) => i.id === app.id)) {
      list.push(app);
      localStorage.setItem("heroio_installed", JSON.stringify(list));
    }
    setInstalled(true);
    toast.success(`✅ ${app.title} installed successfully!`);
  };

  // Chart: 5 star -> 1 star (top to bottom)
  const chartData = [...app.ratings].reverse();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

      {/* ===== APP INFO CARD ===== */}
      <div className="flex flex-col sm:flex-row gap-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8">
        {/* Image */}
        <div className="w-full sm:w-48 h-48 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
          <img
            src={app.image}
            alt={app.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
            {app.title}
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            Developed by{" "}
            <span className="text-purple-600 font-medium">{app.companyName}</span>
          </p>

          <hr className="border-gray-100 mb-5" />

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mb-6">
            {/* Downloads */}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="text-xs text-gray-500">Downloads</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{formatNum(app.downloads)}</p>
            </div>

            {/* Rating */}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-xs text-gray-500">Average Ratings</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{app.ratingAvg}</p>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
                <span className="text-xs text-gray-500">Total Reviews</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{formatNum(app.reviews)}</p>
            </div>
          </div>

          {/* Install Button */}
          <button
            onClick={handleInstall}
            disabled={installed}
            className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all border-2 ${
              installed
                ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                : "bg-transparent text-teal-600 border-teal-500 hover:bg-teal-500 hover:text-white"
            }`}
          >
            {installed
              ? "✓ Installed"
              : `Install Now (${app.size} MB)`}
          </button>
        </div>
      </div>

      {/* ===== RATINGS CHART ===== */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8">
        <h2 className="text-base font-bold text-gray-900 mb-6">Ratings</h2>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: "#6b7280" }}
                axisLine={false}
                tickLine={false}
                width={45}
              />
              <Tooltip
                cursor={{ fill: "rgba(249,115,22,0.05)" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" fill="#f97316" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===== DESCRIPTION ===== */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-base font-bold text-gray-900 mb-4">Description</h2>
        <div className="space-y-4">
          {app.description.split("\n\n").map((para, i) => (
            <p key={i} className="text-sm text-gray-600 leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
