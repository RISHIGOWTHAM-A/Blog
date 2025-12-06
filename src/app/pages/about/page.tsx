"use client";

import dynamic from 'next/dynamic';
import Link from "next/link";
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
            <span className="inline-block mb-6 px-4 py-2 rounded-full border border-gray-300 text-gray-700 text-sm font-medium">
              About us
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Building a healthier future <br className="hidden sm:block" />
              through expert care
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              Experience top-tier healthcare & treatment with our dedicated team of professionals.
            </p>

            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 rounded-full bg-teal-600 text-white font-medium hover:bg-teal-700 transition-all duration-300 transform hover:-translate-y-1"
              >
                Contact us →
              </Link>
            </div>
          </div>
        </section>
        <DoctorSection />
        <HeroSection />
        {/* FAQ Section */}
        <section className="py-1 md:py-24 bg-linear-to-br from-rose-50 via-rose-50 to-amber-50  ">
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
