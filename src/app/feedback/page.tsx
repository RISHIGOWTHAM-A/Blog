"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function FeedbackPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submitFeedback = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200)); // mock request
    setLoading(false);
    alert("Thank you for your feedback!");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] p-8 text-white">
      <div className="max-w-4xl mx-auto space-y-10">

        {/* Back Button */}
        <Button
          onClick={() => router.back()}
          className="bg-white/20 hover:bg-white/30 text-white rounded-xl px-4 py-2 font-semibold"
        >
          ← Back
        </Button>

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold">📝 Feedback Center</h1>
          <p className="text-lg opacity-90">
            We’d love to hear your thoughts or suggestions.
          </p>
        </div>

        {/* Feedback Form */}
        <Card className="p-8 space-y-6 bg-white/10 backdrop-blur-xl border-white/20 rounded-2xl shadow-2xl">
          <h2 className="text-2xl font-semibold">Submit Feedback</h2>

          <Input placeholder="Your Name" className="p-3 text-black rounded-lg" />

          <Input
            type="email"
            placeholder="Your Email"
            className="p-3 text-black rounded-lg"
          />

          <Textarea
            placeholder="Share your feedback..."
            className="p-4 h-32 text-black rounded-lg"
          />

          <Button
            onClick={submitFeedback}
            disabled={loading}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl font-bold text-lg py-4"
          >
            {loading ? "Sending..." : "💡 Submit Feedback"}
          </Button>
        </Card>

        {/* Example Feedback Display */}
        <Card className="p-8 bg-white/10 backdrop-blur-xl border-white/20 rounded-2xl shadow-xl space-y-6">
          <h2 className="text-2xl font-semibold">💬 Recent Feedback</h2>

          <div className="space-y-4">
            <div className="bg-white/10 p-4 rounded-xl">
              <p className="font-semibold">Alice</p>
              <p className="opacity-80 text-sm">Loved the new dashboard design!</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <p className="font-semibold">Bob</p>
              <p className="opacity-80 text-sm">Could you add a dark mode toggle?</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <p className="font-semibold">Charlie</p>
              <p className="opacity-80 text-sm">Everything is working smoothly, great job!</p>
            </div>
          </div>
        </Card>

        {/* Extra Help */}
        <p className="text-center opacity-80">
          Want to share more? <span className="font-semibold">Reach out anytime 💬</span>
        </p>
      </div>
    </div>
  );
}
