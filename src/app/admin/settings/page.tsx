"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
// import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";

export default function AdminSettings() {
  const [theme, setTheme] = useState("dark");

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] p-8 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold">⚙ Admin Settings</h1>

          <Button
            onClick={() => window.history.back()}
            className="rounded-xl bg-white/10 hover:bg-white/20 text-white px-6 py-2"
          >
            ← Back
          </Button>
        </div>

        {/* Profile Section */}
        <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20 rounded-2xl shadow-xl space-y-6">
          <h2 className="text-2xl font-semibold">👤 Profile Information</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              placeholder="Your Name"
              className="p-3 rounded-lg text-black"
            />
            <Input
              placeholder="Your Email"
              className="p-3 rounded-lg text-black"
            />
          </div>

          <Input
            type="password"
            placeholder="Change Password"
            className="p-3 rounded-lg text-black"
          />

          <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-xl px-6 py-3 w-fit">
            Save Changes
          </Button>
        </Card>

        {/* Preferences Section */}
        <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20 rounded-2xl shadow-xl space-y-6">
          <h2 className="text-2xl font-semibold">🎨 Preferences</h2>

          {/* <div className="flex justify-between items-center">
            <span className="text-lg">Dark Mode</span>
            <Switch checked={theme === "dark"} onCheckedChange={() => setTheme(theme === "dark" ? "light" : "dark")} />
          </div> */}

          <div className="flex justify-between items-center">
            <span className="text-lg">Language</span>
            <select className="bg-white/20 backdrop-blur px-4 py-2 rounded-xl border border-white/30 text-white">
              <option className="text-black">English</option>
              <option className="text-black">Tamil</option>
              <option className="text-black">Hindi</option>
            </select>
          </div>
        </Card>

        {/* System Controls Section */}
        <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20 rounded-2xl shadow-xl space-y-6">
          <h2 className="text-2xl font-semibold">🛠 System Controls</h2>

          <div className="flex justify-between items-center">
            <span className="text-lg">API Key</span>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl px-4">
              Regenerate
            </Button>
          </div>

          <p className="text-sm opacity-80">Storage usage: <b>1.2 GB / 10 GB</b></p>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 bg-red-600/20 backdrop-blur-lg border border-red-500/40 rounded-2xl shadow-xl space-y-6">
          <h2 className="text-2xl font-bold text-red-300">⚠ Danger Zone</h2>
          <Button className="bg-red-600 hover:bg-red-700 w-full rounded-xl py-3 font-bold text-white">
            Delete Account
          </Button>
          <Button className="bg-red-400 hover:bg-red-500 w-full rounded-xl py-3 font-bold text-white">
            Delete All Posts
          </Button>
        </Card>

      </div>
    </div>
  );
}
