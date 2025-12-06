"use client";

import React, { useEffect, useState } from "react";
import { getPexelsImage } from "@/app/lib/pexels";

export default function HeroSection() {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [doctorImage, setDoctorImage] = useState("");
  const [nurseImage, setNurseImage] = useState("");

  useEffect(() => {
    async function loadImages() {
      const doctor = await getPexelsImage("doctor talking to patient");
      const nurse = await getPexelsImage("nurse answering phone");
      setDoctorImage(doctor);
      setNurseImage(nurse);
      setImagesLoaded(true);
    }
    loadImages();
  }, []);

  return (
    <section className="w-full py-16 bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
        {/* Left Images */}
        <div className="flex items-center space-x-4">
          {imagesLoaded ? (
            <>
              <img
                src={doctorImage}
                alt="Doctor"
                className="rounded-2xl shadow-xl w-1/2 h-auto object-cover"
              />
              <img
                src={nurseImage}
                alt="Nurse"
                className="rounded-2xl shadow-xl w-1/2 h-auto object-cover"
              />
            </>
          ) : (
            <div className="w-full h-64 bg-gray-100 rounded-2xl animate-pulse"></div>
          )}
        </div>

        {/* Right Text Content */}
        <div>
          <p className="text-gray-500 mb-3 font-medium">Who we are</p>

          <h1 className="text-4xl text-black md:text-5xl font-bold leading-tight mb-6">
            Grow with expert healthcare <br /> built on care & clarity
          </h1>

          <p className="text-lg text-gray-600 mb-6">
            Our team of licensed medical professionals is dedicated to supporting
            individuals through every stage of care.
          </p>

          <a
            href="#"
            className="text-blue-600 font-semibold hover:underline inline-flex items-center"
          >
            View our services <span className="ml-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
