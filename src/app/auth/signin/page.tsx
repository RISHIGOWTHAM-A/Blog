// "use client";

// "use client";

// import { createSupabaseBrowserClient } from "../../lib/supabaseClient";
// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// export default function SignInPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);

//   async function handleSignIn(e: React.FormEvent) {
//     e.preventDefault();
//     setLoading(true);

//     const supabase = createSupabaseBrowserClient();
//     const { error } = await supabase.auth.signInWithPassword({
//       email,
//       password,
//     });

//     setLoading(false);
//     if (error) alert(error.message);
//     else router.push('/');
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
//       <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
//         <h1 className="text-3xl font-bold text-center mb-6">Welcome Back 👋</h1>

//         <form onSubmit={handleSignIn} className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full p-3 rounded-lg bg-gray-700 outline-none"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 rounded-lg bg-gray-700 outline-none"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
//             disabled={loading}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>

//           <p className="text-center mt-4 text-gray-400">
//             Don't have an account?
//             <Link href="/auth/signup" className="text-blue-400 ml-1">
//               Sign Up
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }
"use client";

import { createSupabaseBrowserClient } from "../../lib/supabaseClient";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);
    if (error) alert(error.message);
    else router.push("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-950 to-indigo-900 text-white">

      {/* 🌟 Particle Background */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse-slow"></div>
      </div>

      {/* ❇ Floating Blog Icons */}
      <div className="absolute top-10 left-10 text-white/20 text-6xl animate-float-slow">🖋️</div>
      <div className="absolute bottom-16 right-20 text-white/20 text-6xl animate-float-medium">📝</div>
      <div className="absolute top-1/2 left-1/2 text-white/20 text-7xl animate-float-fast">💬</div>

      {/* ✨ Main Glass Card */}
      <div className="relative bg-white/10 backdrop-blur-xl p-10 rounded-[32px] shadow-2xl w-full max-w-lg border border-white/20 hover:shadow-purple-500/40 transition-shadow duration-500 animate-fadeIn">

        <h1 className="text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg">
          Blog Login ✍️
        </h1>

        <p className="text-gray-300 text-center mb-8 text-lg">
          Enter your credentials to access the admin dashboard
        </p>

        <form onSubmit={handleSignIn} className="space-y-6">

          {/* Email Input */}
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full p-3 mt-2 rounded-xl bg-black/25 border border-white/20 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 transition-all outline-none text-white placeholder-gray-400 hover:scale-105 duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-3 mt-2 rounded-xl bg-black/25 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400 transition-all outline-none text-white placeholder-gray-400 hover:scale-105 duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Sign-in Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 hover:scale-105 hover:brightness-110 p-3 rounded-xl font-semibold shadow-lg shadow-purple-700/40 hover:shadow-pink-500/60 transition-all duration-300 text-lg"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Signup Link */}
          <p className="text-center mt-4 text-gray-300">
            New to the blog platform?
            <Link href="/auth/signup" className="text-pink-400 hover:text-pink-300 font-semibold ml-1 hover:underline">
              Create an account
            </Link>
          </p>

        </form>
      </div>

      {/* 🔧 Animations */}
      <style>{`
        @keyframes floatSlow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes floatMedium {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
          100% { transform: translateY(0px); }
        }
        @keyframes floatFast {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-35px); }
          100% { transform: translateY(0px); }
        }
        .animate-float-slow { animation: floatSlow 6s ease-in-out infinite; }
        .animate-float-medium { animation: floatMedium 4s ease-in-out infinite; }
        .animate-float-fast { animation: floatFast 3s ease-in-out infinite; }

        @keyframes wave {
          from { transform: translateY(10px); }
          to { transform: translateY(0px); }
        }
        .animate-wave { animation: wave 3s ease-in-out infinite alternate; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease-out; }

        @keyframes pulseSlow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
        .animate-pulse-slow { animation: pulseSlow 6s infinite; }
      `}</style>
    </div>
  );
}
