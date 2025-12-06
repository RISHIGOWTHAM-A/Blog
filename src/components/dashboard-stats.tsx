// "use client";

// import { useEffect, useState } from "react";
// import { supabase } from "@/lib/supabaseClient";
// import { Card, CardContent } from "../components/ui/card";
// import { FileText, Users } from "lucide-react";

// export function DashboardStats() {
//   const [totalPosts, setTotalPosts] = useState<number | null>(null);
//   const [totalUsers, setTotalUsers] = useState<number | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
        
//         // Fetch Total Posts
//         const { count: postsCount, error: postsError } = await supabase
//           .from("posts")
//           .select("*", { count: "exact", head: true });

//         // Fetch Total Users
//         const { count: usersCount, error: usersError } = await supabase
//           .from("users")
//           .select("*", { count: "exact", head: true });

//         if (postsError || usersError) {
//           throw new Error(postsError?.message || usersError?.message);
//         }

//         setTotalPosts(postsCount);
//         setTotalUsers(usersCount);
//       } catch (err) {
//         console.error("Error fetching dashboard stats:", err);
//         setError("Failed to load dashboard statistics. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//         <Card className="rounded-2xl shadow-md">
//           <CardContent className="flex items-center justify-between p-6">
//             <div>
//               <p className="text-sm text-muted-foreground">Total Posts</p>
//               <h2 className="text-3xl font-bold">...</h2>
//             </div>
//             <div className="p-3 rounded-full bg-primary/10">
//               <FileText className="w-6 h-6" />
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="rounded-2xl shadow-md">
//           <CardContent className="flex items-center justify-between p-6">
//             <div>
//               <p className="text-sm text-muted-foreground">Total Users</p>
//               <h2 className="text-3xl font-bold">...</h2>
//             </div>
//             <div className="p-3 rounded-full bg-primary/10">
//               <Users className="w-6 h-6" />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
//         {error}
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//       {/* 📝 Total Posts */}
//       <Card className="rounded-2xl shadow-md">
//         <CardContent className="flex items-center justify-between p-6">
//           <div>
//             <p className="text-sm text-muted-foreground">Total Posts</p>
//             <h2 className="text-3xl font-bold">{totalPosts !== null ? totalPosts : "0"}</h2>
//           </div>
//           <div className="p-3 rounded-full bg-primary/10">
//             <FileText className="w-6 h-6" />
//           </div>
//         </CardContent>
//       </Card>

//       {/* 👤 Total Users */}
//       <Card className="rounded-2xl shadow-md">
//         <CardContent className="flex items-center justify-between p-6">
//           <div>
//             <p className="text-sm text-muted-foreground">Total Users</p>
//             <h2 className="text-3xl font-bold">{totalUsers !== null ? totalUsers : "0"}</h2>
//           </div>
//           <div className="p-3 rounded-full bg-primary/10">
//             <Users className="w-6 h-6" />
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Card, CardContent } from "../components/ui/card";
import { FileText, Users } from "lucide-react";

export function DashboardStats() {
  const [totalPosts, setTotalPosts] = useState<number | null>(null);
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Count Posts
        const { count: postsCount, error: postsError } = await supabase
          .from("posts")
          .select("*", { count: "exact", head: true });

        // Count Users (via API Route)
        const res = await fetch("/api/users-count");
        const usersData = await res.json();

        if (postsError || usersData.error) {
          throw new Error(postsError?.message || usersData.error);
        }

        setTotalPosts(postsCount);
        setTotalUsers(usersData.count);
      } catch (err) {
        console.error("Dashboard stats error:", err);
        setError("Failed to load dashboard statistics. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-md animate-pulse">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-gray-500">Total Posts</p>
              <h2 className="text-3xl font-bold">...</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md animate-pulse">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <h2 className="text-3xl font-bold">...</h2>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return <div className="rounded-lg bg-red-100 border border-red-500 p-4 text-red-600">{error}</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

      <Card className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <p className="text-sm opacity-80">Total Posts</p>
            <h2 className="text-4xl font-bold">{totalPosts ?? "0"}</h2>
          </div>
          <div className="p-3 rounded-full bg-white/20">
            <FileText className="w-7 h-7" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <p className="text-sm opacity-80">Total Users</p>
            <h2 className="text-4xl font-bold">{totalUsers ?? "0"}</h2>
          </div>
          <div className="p-3 rounded-full bg-white/20">
            <Users className="w-7 h-7" />
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
  