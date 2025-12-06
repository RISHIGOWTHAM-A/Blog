"use client";

import dynamic from 'next/dynamic';
import Link from "next/link";
import { ArrowRight } from 'lucide-react';
import Header from '../../components/Header';
import HeroSection from '../components/HeroSection';
import DoctorSection from '../components/DoctorSection';

const FAQ = dynamic(() => import('../../components/FAQ'), {
    loading: () => <div className="min-h-[200px] flex items-center justify-center">Loading FAQ...</div>,
    ssr: true
});

const HeroBanner = dynamic(() => import('../../components/HeroBanner'), {
    loading: () => <div className="min-h-[200px] bg-gray-100"></div>,
    ssr: true
});

const Footer = dynamic(() => import('../../components/Footer'), {
    loading: () => <div className="h-20 bg-gray-900"></div>,
    ssr: true
});

export default function About() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="w-full bg-linear-to-br from-rose-50 via-rose-50 to-amber-50 py-24 md:py-32 text-center">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Small Badge */}
                        <span className="inline-block mb-6 px-4 py-2 rounded-full border border-gray-300 text-gray-700 text-sm font-medium">
                            Services
                        </span>

                        {/* Heading */}
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                            Your health, our mission
                        </h1>

                        {/* Subtext */}
                        <p className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed">
                            Explore our trusted healthcare services designed to support
                            your health at every step. From quick consultations.
                        </p>

                        {/* Buttons */}
                        <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">

                            {/* Primary Button */}
                            <a
                                href="#contact"
                                className="bg-teal-600 text-white px-8 py-3 rounded-full font-medium text-lg flex items-center gap-2 shadow-md hover:bg-teal-700 transition"
                            >
                                Get in touch <ArrowRight size={18} />
                            </a>

                            {/* Secondary Link */}
                            <a
                                href="#doctors"
                                className="text-gray-900 text-lg font-medium flex items-center gap-1 hover:underline"
                            >
                                View doctors
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>
                </section>
                <DoctorSection />
                <HeroSection />
                {/* FAQ Section */}
                <section className="py-1 md:py-24 bg-linear-to-br from-rose-50 via-rose-50 to-amber-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <FAQ />
                    </div>
                </section>

                {/* Hero Banner Section */}
                <section className="py-16 md:py-24 bg-linear-to-br from-rose-50 via-rose-50 to-amber-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <HeroBanner />
                    </div>
                </section>
            </main>

            {/* Footer */}
            <div className="mt-auto">
                <Footer />
            </div>
        </div>
    );
}
