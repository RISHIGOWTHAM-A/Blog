"use client";

import React from "react";
import Link from "next/link";

const Hero: React.FC = () => {
    return (
        <section
            aria-label="Blogs hero"
            className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50"
        >
            {/* Reduced padding */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 lg:pt-20 pb-10 md:pb-12 lg:pb-14">
                <div className="text-center">
                    <span className="inline-block mb-4 rounded-full bg-white/80 text-slate-700 px-3 py-1 text-xs font-medium shadow-sm">
                        Blogs
                    </span>

                    {/* Smaller heading sizes */}
                    <h1 className="mt-3 font-extrabold tracking-tight text-slate-900 leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                        Insights that care for you
                    </h1>

                    {/* Reduced paragraph size */}
                    <p className="mt-4 mx-auto max-w-xl text-slate-600 text-sm sm:text-base md:text-lg">
                        Explore expert tips, wellness guides, and everyday health advice written to keep you informed & prepared
                    </p>

                    {/* Smaller button */}
                    <div className="mt-8 flex items-center justify-center">
                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-full bg-teal-700/95 px-5 py-2.5 text-white text-xs sm:text-sm font-semibold shadow-[0_12px_24px_rgba(3,105,122,0.12)] hover:shadow-[0_18px_36px_rgba(3,105,122,0.14)] focus:outline-none focus-visible:ring-3 focus-visible:ring-teal-200 active:translate-y-0.5 transition-transform"
                            aria-label="Contact us"
                        >
                            <span>Contact us</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Smaller glow */}
            <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
                <div className="w-36 h-16 rounded-full bg-teal-600/10 blur-2xl" aria-hidden />
            </div>
        </section>
    );
};

export default Hero;
