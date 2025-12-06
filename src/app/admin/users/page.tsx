
// "use client"; // Must be the first line

// import { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { useRouter } from "next/navigation";

// type User = {
//   id: string;
//   email: string;
//   created_at: string;
// };

// export default function UsersPage() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   const fetchUsers = async () => {
//     const res = await fetch("/api/users/list");
//     const data = await res.json();
//     setUsers(data.users);
//   };

//   const createUser = async () => {
//     if (!email || !password) return alert("Email & Password required");
//     setLoading(true);

//     await fetch("/api/users/create", {
//       method: "POST",
//       body: JSON.stringify({ email, password }),
//     });

//     setLoading(false);
//     setEmail("");
//     setPassword("");
//     fetchUsers();
//   };

//   const deleteUser = async (id: string) => {
//     if (!confirm("Delete this user permanently?")) return;

//     await fetch("/api/users/delete", {
//       method: "DELETE",
//       body: JSON.stringify({ id }),
//     });

//     fetchUsers();
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div className="p-6 max-w-6xl mx-auto space-y-10">
//       <div className="flex justify-between items-center">
//         <h1 className="text-3xl font-bold text-primary">Users Dashboard</h1>

//         <Button
//           onClick={() => router.push("/dashboard")}
//           className="rounded-xl font-semibold bg-gray-700 hover:bg-gray-900 text-white"
//         >
//           ← Back to Dashboard
//         </Button>
//       </div>

//       <Card className="p-6 space-y-4 shadow-xl border rounded-2xl">
//         <h2 className="text-xl font-semibold">Add New User</h2>

//         <div className="grid sm:grid-cols-3 gap-4">
//           <input
//             placeholder="Enter email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border p-3 rounded-lg"
//           />
//           <input
//             placeholder="Enter password"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border p-3 rounded-lg"
//           />
//           <Button
//             onClick={createUser}
//             disabled={loading}
//             className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white"
//           >
//             {loading ? "Creating..." : "Add User"}
//           </Button>
//         </div>
//       </Card>

//       <Card className="overflow-x-auto p-4 border shadow-xl rounded-2xl">
//         <table className="w-full text-sm">
//           <thead>
//             <tr className="border-b bg-gray-100">
//               <th className="py-3 px-2 text-left font-semibold">Email</th>
//               <th className="py-3 px-2 text-left font-semibold">Created At</th>
//               <th className="py-3 px-2 text-center font-semibold">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users?.map((user) => (
//               <tr key={user.id} className="border-b hover:bg-gray-50">
//                 <td className="py-3 px-2">{user.email}</td>
//                 <td className="py-3 px-2">
//                   {new Date(user.created_at).toLocaleDateString()}
//                 </td>
//                 <td className="py-3 text-center">
//                   <Button
//                     variant="destructive"
//                     onClick={() => deleteUser(user.id)}
//                     className="rounded-lg bg-red-600 hover:bg-red-700 text-white"
//                   >
//                     Delete
//                   </Button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {users?.length === 0 && (
//           <p className="text-center py-6 text-muted-foreground">No users found</p>
//         )}
//       </Card>
//     </div>
//   );
// }
"use client"; //must be first line

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

type User = {
  id: string;
  email: string;
  created_at: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchUsers = async () => {
    const res = await fetch("/api/users/list");
    const data = await res.json();
    setUsers(data.users);
  };

  const createUser = async () => {
    if (!email || !password) return alert("Email & Password required");
    setLoading(true);

    await fetch("/api/users/create", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);
    setEmail("");
    setPassword("");
    fetchUsers();
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Delete this user permanently?")) return;

    await fetch("/api/users/delete", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
<div className="min-h-screen w-full bg-gradient-to-br from-[#1e3c72] via-[#2a5298] to-[#4b6cb7] p-6">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
            Users Dashboard
          </h1>

          <Button
            onClick={() => router.push("/dashboard")}
            className="rounded-xl bg-gray-800 hover:bg-black text-white px-6 py-2 text-sm font-semibold shadow-md"
          >
            ← Back to Dashboard
          </Button>
        </div>

        {/* Add User Section */}
        <Card className="p-6 space-y-5 shadow-2xl border-2 border-gray-200 rounded-2xl bg-white/90 backdrop-blur">
          <h2 className="text-xl font-semibold text-gray-900">Add New User</h2>

          <div className="grid sm:grid-cols-3 gap-4">
            <input
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <input
              placeholder="Enter password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <Button
              onClick={createUser}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-lg transition-all"
            >
              {loading ? "Creating..." : "➕ Add User"}
            </Button>
          </div>
        </Card>

        {/* User Table */}
        <Card className="overflow-x-auto p-6 border shadow-2xl rounded-2xl bg-white/90 backdrop-blur">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="py-3 px-3 text-left font-semibold">Email</th>
                <th className="py-3 px-3 text-left font-semibold">Created At</th>
                <th className="py-3 px-3 text-center font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50 transition-all">
                  <td className="py-3 px-3 font-medium">{user.email}</td>
                  <td className="py-3 px-3">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 text-center">
                    <Button
                      onClick={() => deleteUser(user.id)}
                      className="rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 py-1 font-semibold shadow-sm"
                    >
                      🗑 Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users?.length === 0 && (
            <p className="text-center py-6 text-gray-600 font-medium">No users found</p>
          )}
        </Card>
      </div>
    </div>
  );
}
