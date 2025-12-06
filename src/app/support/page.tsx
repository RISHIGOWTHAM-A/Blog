"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "../../components/ui/textarea";

export default function SupportPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submitSupport = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200)); // mock request
    setLoading(false);
    alert("Support ticket sent successfully!");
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
          <h1 className="text-4xl font-extrabold">📞 Support Center</h1>
          <p className="text-lg opacity-90">
            Need help? We’re here to assist you anytime.
          </p>
        </div>

        {/* Contact Form */}
        <Card className="p-8 space-y-6 bg-white/10 backdrop-blur-xl border-white/20 rounded-2xl shadow-2xl">
          <h2 className="text-2xl font-semibold">Send a Support Request</h2>

          <Input placeholder="Your Name" className="p-3 text-black rounded-lg" />

          <Input
            type="email"
            placeholder="Your Email"
            className="p-3 text-black rounded-lg"
          />

          <Textarea
            placeholder="Describe your issue..."
            className="p-4 h-32 text-black rounded-lg"
          />

          <Button
            onClick={submitSupport}
            disabled={loading}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl font-bold text-lg py-4"
          >
            {loading ? "Sending..." : "📨 Submit Request"}
          </Button>
        </Card>

        {/* FAQ Section */}
        <Card className="p-8 bg-white/10 backdrop-blur-xl border-white/20 rounded-2xl shadow-xl space-y-6">
          <h2 className="text-2xl font-semibold">❓ Frequently Asked Questions</h2>

          <div className="space-y-4">
            <details className="bg-white/10 rounded-xl p-4 cursor-pointer">
              <summary className="font-semibold">How long does support take?</summary>
              <p className="mt-2 opacity-80 text-sm">
                We usually respond within 24 hours for most requests.
              </p>
            </details>

            <details className="bg-white/10 rounded-xl p-4 cursor-pointer">
              <summary className="font-semibold">Can I contact you directly?</summary>
              <p className="mt-2 opacity-80 text-sm">
                Yes, email us anytime at support@yourapp.com
              </p>
            </details>

            <details className="bg-white/10 rounded-xl p-4 cursor-pointer">
              <summary className="font-semibold">Where can I report bugs?</summary>
              <p className="mt-2 opacity-80 text-sm">
                Use the form above or message us directly from the dashboard.
              </p>
            </details>
          </div>
        </Card>

        {/* Extra Help */}
        <p className="text-center opacity-80">
          Still stuck? <span className="font-semibold">Chat with us via live support 💬</span>
        </p>
      </div>
    </div>
  );
}
