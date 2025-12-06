"use client";

import { useEffect, useState } from "react";
import { Cog6ToothIcon, HeartIcon, Squares2X2Icon } from "@heroicons/react/24/solid";

export default function DoctorSection() {
  const [doctorImg, setDoctorImg] = useState<string>("");

  useEffect(() => {
    async function fetchDoctorImage() {
      const res = await fetch(
        "https://api.pexels.com/v1/search?query=doctor&per_page=1",
        {
          headers: {
            Authorization: "CdMwrjxDoAX5YaimGXGTJhy9JhDQ7iResJ0Su779vtY9KAlFm6DefXXI",
          },
        }
      );

      const data = await res.json();
      const image = data?.photos?.[0]?.src?.large;

      setDoctorImg(image);
    }

    fetchDoctorImage();
  }, []);

  return (
    <section className="w-full px-6 lg:px-20 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center  bg-linear-to-br from-rose-50 via-rose-50 to-amber-50 ">
      
      {/* LEFT SIDE CONTENT */}
      <div className="space-y-10">
        {/* Feature 1 */}
        <div className="flex gap-5">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100">
            <Cog6ToothIcon className="w-6 h-6 text-teal-600" />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black ">Modern instruments</h3>
            <p className="text-gray-600">
              We use advanced tools and technology to ensure precise diagnosis and effective treatments
            </p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex gap-5">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100">
            <HeartIcon className="w-6 h-6 text-teal-600" />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black">Trusted diagnostics</h3>
            <p className="text-gray-600">
              Our testing methods are accurate, fast, and handled by skilled professionals focused on your health
            </p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex gap-5">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100">
            <Squares2X2Icon className="w-6 h-6 text-teal-600" />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black ">Expert support</h3>
            <p className="text-gray-600">
              From consultation to recovery, our team is here to guide you with personalized care and experts
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="flex justify-center">
        <div className="rounded-3xl bg-rose-50 p-4">
          {doctorImg ? (
            <img
              src={doctorImg}
              alt="Doctor"
              className="rounded-3xl w-[420px] object-cover"
            />
          ) : (
            <div className="w-[420px] h-[420px] bg-gray-200 rounded-3xl animate-pulse" />
          )}
        </div>
      </div>
    </section>
  );
}
