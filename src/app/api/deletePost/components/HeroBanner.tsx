"use client";

export default function HeroBanner() {
  return (
    <section className="w-full flex justify-center bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50 py-10">
      <div className="w-full max-w-6xl rounded-[40px] bg-[#0B7785] text-white py-24 px-8 relative shadow-xl overflow-hidden">
        {/* dotted/noise overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />

        {/* content */}
        <div className="relative text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Your wellness journey <br /> begins in one click
          </h1>

          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Book your appointment today and experience expert care designed
            around you to be better
          </p>

          <div className="flex items-center justify-center gap-6 pt-4">
            <button className="bg-white text-[#0B7785] font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition flex items-center gap-2">
              Contact us <span>→</span>
            </button>

            <button className="text-white font-semibold flex items-center gap-1 hover:opacity-80 transition">
              Our services <span>↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
