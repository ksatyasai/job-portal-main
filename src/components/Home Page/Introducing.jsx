import React from 'react';

export default function Introducing() {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-10 mb-12">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">

        {/* Logo */}
        <div className="flex-shrink-0 w-24 h-24 rounded-full bg-[#fdf6f3] flex items-center justify-center">
          <img
            src="/logo-main.webp"
            alt="Campus Logo"
            className="h-12 object-contain"
          />
        </div>

        {/* Text Content */}
        <div className="flex-1">
          <h3 className="text-lg md:text-xl font-semibold mb-1 text-black">
            Introducing a career platform for college students & fresh grads
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Explore contests, webinars, take aptitude test, prepare for your dream career & find jobs & internships
          </p>

          {/* Chips */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {["Expert speak", "Contests", "NCAT", "Pathfinder", "Jobs & Internships"].map((item, idx) => (
              <span
                key={idx}
                className="text-sm font-medium px-4 py-1.5 bg-white border border-gray-200 rounded-full hover:shadow-sm cursor-pointer transition"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="w-full md:w-auto">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-2 rounded-full w-full md:w-auto">
            Explore now
          </button>
        </div>
      </div>
    </section>
  );
}