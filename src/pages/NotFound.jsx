import { useNavigate } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        {/* 404 Illustration */}
        <div className="mb-10 select-none">
          <div className="relative w-72 h-64 mx-auto">

            {/* Decorative plant leaves */}
            <div className="absolute -top-2 left-6 text-teal-600 text-4xl opacity-70">🌿</div>
            <div className="absolute top-0 right-4 text-teal-700 text-3xl opacity-60">🌱</div>
            <div className="absolute bottom-2 right-2 text-teal-500 text-2xl opacity-50">🍃</div>

            {/* Gear icons */}
            <div className="absolute top-2 right-20 text-blue-300 text-2xl">⚙</div>
            <div className="absolute top-6 left-14 text-blue-200 text-lg">⚙</div>

            {/* Decorative dots/plus */}
            <div className="absolute top-1 right-12 text-purple-300 text-sm font-bold">+</div>
            <div className="absolute top-3 right-8 text-purple-200 text-xs">○</div>
            <div className="absolute top-8 left-8 text-purple-300 text-xs">+</div>

            {/* Laptop body */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Screen */}
                <div className="w-56 h-40 bg-gray-800 rounded-t-xl border-4 border-gray-700 flex items-center justify-center shadow-2xl relative overflow-hidden">
                  {/* Address bar */}
                  <div className="absolute top-2 left-3 right-3 h-3 bg-gray-600 rounded-sm flex items-center gap-1 px-1">
                    <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-500 rounded-sm mx-1"></div>
                  </div>
                  {/* Screen content */}
                  <div className="w-48 h-28 bg-gray-100 rounded flex items-center justify-center">
                    <span className="text-5xl font-extrabold text-purple-600 tracking-tighter">404</span>
                  </div>
                  {/* Underscore lines */}
                  <div className="absolute bottom-3 left-8 right-8 space-y-1">
                    <div className="h-0.5 bg-gray-300 rounded w-3/4 mx-auto"></div>
                  </div>
                </div>

                {/* Laptop base */}
                <div className="w-64 h-4 bg-gray-700 rounded-b-xl -mt-0.5 shadow-lg"></div>
                <div className="w-44 h-1.5 bg-gray-600 mx-auto rounded-b-sm"></div>

                {/* Mouse */}
                <div className="absolute -bottom-12 right-2">
                  <div className="w-1 h-10 bg-purple-400 rounded-full"></div>
                  <div className="w-9 h-11 bg-purple-500 rounded-full shadow-md -mt-1"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 text-center">
          Oops, page not found!
        </h2>
        <p className="text-gray-500 text-sm mb-8 text-center">
          The page you are looking for is not available.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-10 py-3 rounded-lg transition-colors text-sm"
        >
          Go Back!
        </button>
      </main>

      <Footer />
    </div>
  );
}
