"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqList: FAQItem[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "You can book an appointment online through our website or contact our support team.",
  },
  {
    question: "Do you accept walk-in patients?",
    answer:
      "Yes, we accept walk-ins depending on the doctor’s availability for the day.",
  },
  {
    question: "What should I bring for my first visit?",
    answer:
      "Please bring a valid ID, previous medical records, and any medications you're currently taking.",
  },
  {
    question: "Are your doctors licensed and experienced?",
    answer:
      "All of our doctors are fully licensed professionals with years of clinical experience.",
  },
  {
    question: "Can I reschedule or cancel my appointment?",
    answer:
      "Yes, appointments can be rescheduled or canceled through your dashboard or by contacting support.",
  },
  {
    question: "Do you accept health insurance?",
    answer:
      "We accept all major insurance providers. Contact support to verify your specific plan.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full text-black bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50 shadow-md">
      <div className="max-w-3xl mx-auto px-6">
        {/* Badge */}
        <div className="flex justify-center mb-4">
          <span className="px-4 py-1 text-sm rounded-full border border-gray-300">
            FAQ
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-semibold text-center mb-3">
          Answers to your questions
        </h2>

        {/* Sub text */}
        <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
          Get quick, clear information about our services, appointments,
          support, and more
        </p>

        {/* FAQ List */}
        <div className="space-y-2">
          {faqList.map((item, index) => (
            <div key={index} className="border-b border-gray-200 pb-3">
              {/* Question row */}
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between py-4 text-left"
              >
                <span className="text-lg">{item.question}</span>

                <div
                  className={`p-2 rounded-full bg-teal-600 text-white transition-transform duration-300 ${
                    openIndex === index ? "rotate-90" : ""
                  }`}
                >
                  <ChevronRight size={18} />
                </div>
              </button>

              {/* Animated Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 pl-1 pr-10 pb-4">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
