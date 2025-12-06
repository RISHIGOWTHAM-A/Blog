// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { supabase } from "@/lib/supabaseClient";

// interface Post {
//   id: string;
//   title: string;
//   body: string;
//   created_at: string;
// }

// // Fetch Blogs
// const fetchPosts = async (): Promise<Post[]> => {
//   const { data, error } = await supabase
//     .from("posts")
//     .select("*")
//     .order("created_at", { ascending: false });

//   if (error) throw error;
//   return data || [];
// };

// // Delete Post directly from Supabase
// const deletePostSupabase = async (id: string) => {
//   const { error } = await supabase.from("posts").delete().eq("id", id);
//   if (error) throw error;
// };

// export default function BlogPage() {
//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const queryClient = useQueryClient();

//   // GET BLOGS
//   const { data: posts, isLoading } = useQuery({
//     queryKey: ["posts"],
//     queryFn: fetchPosts,
//   });

//   // CREATE BLOG
//   const createPost = useMutation({
//     mutationFn: async () => {
//       if (!title || !body) throw new Error("Fill all fields");

//       const { error } = await supabase.from("posts").insert([{ title, body }]);
//       if (error) throw error;
//     },
//     onSuccess: () => {
//       setTitle("");
//       setBody("");
//       queryClient.invalidateQueries({ queryKey: ["posts"] });
//     },
//   });

//   // DELETE BLOG
//   const deletePost = useMutation({
//     mutationFn: (id: string) => deletePostSupabase(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["posts"] });
//     },
//   });

//   return (
//     <div className="max-w-4xl mx-auto p-6 space-y-10">
//       {/* Header */}
//       <div className="flex justify-between mb-6">
//         <h1 className="text-3xl font-bold">All Blogs</h1>
//         <span className="bg-black text-white px-4 py-2 rounded">
//           Live Create Enabled
//         </span>
//       </div>

//       {/* Create Blog Form */}
//       <div className="border p-6 rounded space-y-4">
//         <h2 className="text-2xl font-bold">Create New Blog</h2>

//         <input
//           className="w-full border p-2 rounded"
//           placeholder="Blog Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <textarea
//           className="w-full border p-2 rounded h-32"
//           placeholder="Blog Content"
//           value={body}
//           onChange={(e) => setBody(e.target.value)}
//         />

//         <button
//           onClick={() => createPost.mutate()}
//           disabled={createPost.isPending}
//           className="bg-black text-white px-6 py-2 rounded"
//         >
//           {createPost.isPending ? "Publishing..." : "Publish"}
//         </button>
//       </div>

//       {/* Blog List */}
//       <div className="space-y-4">
//         {isLoading && <p>Loading blogs...</p>}

//         {posts?.map((post) => (
//           <div
//             key={post.id}
//             className="relative p-5 border rounded hover:bg-gray-50"
//           >
//             <Link href={`/blog/${post.id}`} className="block">
//               <h2 className="text-xl font-semibold">{post.title}</h2>
//               <p className="text-gray-600 line-clamp-2">{post.body}</p>
//               <p className="text-xs text-gray-400 mt-2">
//                 {new Date(post.created_at).toDateString()}
//               </p>
//             </Link>

//             {/* Delete Button */}
//             <button
//               onClick={() => {
//                 if (confirm("Are you sure you want to delete this post?")) {
//                   deletePost.mutate(post.id);
//                 }
//               }}
//               disabled={deletePost.isPending}
//               className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//             >
//               {deletePost.isPending ? "Deleting..." : "Delete"}
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



// "use client";

// import { useState } from "react";
// import dynamic from "next/dynamic";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { supabase } from "@/lib/supabaseClient";
// import Link from "next/link";

// // Components
// const Header = dynamic(() => import('../../components/Header'), { 
//   loading: () => <div className="h-20 bg-gray-100"></div>,
//   ssr: true
// });

// const HeroBanner = dynamic(() => import('../../components/HeroBanner'), { 
//   loading: () => <div className="min-h-[200px] bg-gray-100"></div>,
//   ssr: true
// });

// const FAQ = dynamic(() => import('../../components/FAQ'), { 
//   loading: () => <div className="min-h-[200px] flex items-center justify-center">Loading FAQ...</div>,
//   ssr: true
// });

// const Footer = dynamic(() => import('../../components/Footer'), { 
//   loading: () => <div className="h-20 bg-gray-900"></div>,
//   ssr: true
// });

// interface Post {
//   id: string;
//   title: string;
//   body: string;
//   created_at: string;
// }

// // Fetch Blogs
// const fetchPosts = async (): Promise<Post[]> => {
//   const { data, error } = await supabase
//     .from("posts")
//     .select("*")
//     .order("created_at", { ascending: false });
//   if (error) throw error;
//   return data || [];
// };

// // Delete Post
// const deletePostSupabase = async (id: string) => {
//   const { error } = await supabase.from("posts").delete().eq("id", id);
//   if (error) throw error;
// };

// export default function BlogPage() {
//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const queryClient = useQueryClient();

//   // Queries & Mutations
//   const { data: posts, isLoading } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });

//   const createPost = useMutation({
//     mutationFn: async () => {
//       if (!title || !body) throw new Error("Fill all fields");
//       const { error } = await supabase.from("posts").insert([{ title, body }]);
//       if (error) throw error;
//     },
//     onSuccess: () => {
//       setTitle("");
//       setBody("");
//       queryClient.invalidateQueries({ queryKey: ["posts"] });
//     }
//   });

//   const deletePost = useMutation({
//     mutationFn: (id: string) => deletePostSupabase(id),
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
//   });

//   const colors = [
//     "from-red-100 to-red-200",
//     "from-green-100 to-green-200",
//     "from-blue-100 to-blue-200",
//     "from-yellow-100 to-yellow-200",
//     "from-purple-100 to-purple-200",
//     "from-pink-100 to-pink-200",
//     "from-teal-100 to-teal-200"
//   ];

//   const textColors = [
//     "text-red-800",
//     "text-green-800",
//     "text-blue-800",
//     "text-yellow-900",
//     "text-purple-800",
//     "text-pink-800",
//     "text-teal-800"
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50">
//       {/* Header */}
//       <Header />

//       <div className="max-w-7xl mx-auto p-6 space-y-10">
//         {/* Page Title */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-800">All Blogs</h1>
//           <span className="mt-4 md:mt-0 bg-black text-white px-5 py-2 rounded-lg shadow-lg">
//             Live Create Enabled
//           </span>
//         </div>

//         {/* Create Blog Form */}
//         <div className="bg-white shadow-lg border rounded-lg p-6 space-y-4">
//           <h2 className="text-2xl font-bold text-gray-700">Create New Blog</h2>

//           <input
//             className="w-full border border-gray-300 text-black p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
//             placeholder="Blog Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//           <textarea
//             className="w-full border border-gray-300 text-black p-3 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-rose-300"
//             placeholder="Blog Content"
//             value={body}
//             onChange={(e) => setBody(e.target.value)}
//           />

//           <button
//             onClick={() => createPost.mutate()}
//             disabled={createPost.isPending}
//             className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg shadow-lg transition"
//           >
//             {createPost.isPending ? "Publishing..." : "Publish"}
//           </button>
//         </div>

//         {/* Blog List */}
//         {isLoading && <p className="text-center text-gray-500">Loading blogs...</p>}

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts?.map((post, idx) => (
//             <div
//               key={post.id}
//               className={`relative flex flex-col justify-between p-6 rounded-xl bg-gradient-to-br ${colors[idx % colors.length]} shadow-lg hover:scale-105 transform transition`}
//             >
//               <div>
//                 <h2 className={`text-xl font-semibold mb-2 ${textColors[idx % textColors.length]}`}>{post.title}</h2>
//                 <p className="text-gray-800 whitespace-pre-wrap mb-4">{post.body}</p>
//                 <p className="text-xs text-gray-500">{new Date(post.created_at).toDateString()}</p>
//               </div>

//               {/* Delete Button below content */}
//               <button
//                 onClick={() => {
//                   if (confirm("Are you sure you want to delete this post?")) {
//                     deletePost.mutate(post.id);
//                   }
//                 }}
//                 disabled={deletePost.isPending}
//                 className="mt-4 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 shadow-md"
//               >
//                 {deletePost.isPending ? "Deleting..." : "Delete"}
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FAQ Section */}
//       <FAQ />

//       {/* Hero Banner below FAQ */}
//       <HeroBanner />

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// }

"use client"

import { useState } from "react";
import dynamic from "next/dynamic";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";

// Components
const Header = dynamic(() => import('../../components/Header'), {
  loading: () => <div className="h-20 bg-gray-100"></div>,
  ssr: true
});
const HeroBanner = dynamic(() => import('../../components/HeroBanner'), {
  loading: () => <div className="min-h-[200px] bg-gray-100"></div>,
  ssr: true
});
const FAQ = dynamic(() => import('../../components/FAQ'), {
  loading: () => <div className="min-h-[200px] flex items-center justify-center">Loading FAQ...</div>,
  ssr: true
});
const Footer = dynamic(() => import('../../components/Footer'), {
  loading: () => <div className="h-20 bg-gray-900"></div>,
  ssr: true
});

interface Post {
  id: string;
  title: string;
  body: string;
  created_at: string;
}

interface Comment {
  id: number;
  body: string;
}

// ---------------------- Supabase Functions ----------------------

// Fetch posts from Supabase
const fetchPosts = async (): Promise<Post[]> => {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
};

// Create post in Supabase
const createPostSupabase = async (title: string, body: string) => {
  const { error } = await supabase.from("posts").insert([{ title, body }]);
  if (error) throw error;
};

// Delete post from Supabase
const deletePostSupabase = async (id: string) => {
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw error;
};

// Fetch comments for a post (JSONPlaceholder)
const fetchComments = async (postId: string): Promise<Comment[]> => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
  if (!res.ok) throw new Error("Failed to fetch comments");
  return res.json();
};

// ---------------------- Main Component ----------------------

export default function BlogPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [modalContent, setModalContent] = useState<string>("");

  const queryClient = useQueryClient();

  // Fetch posts
  const { data: posts, isLoading } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });

  // Create post mutation
  const createPost = useMutation({
    mutationFn: () => createPostSupabase(title, body),
    onSuccess: () => {
      setTitle("");
      setBody("");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });

  // Delete post mutation
  const deletePost = useMutation({
    mutationFn: (id: string) => deletePostSupabase(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] })
  });

  // Colors for cards
  const colors = [
    "from-red-100 to-red-200",
    "from-green-100 to-green-200",
    "from-blue-100 to-blue-200",
    "from-yellow-100 to-yellow-200",
    "from-purple-100 to-purple-200",
    "from-pink-100 to-pink-200",
    "from-teal-100 to-teal-200"
  ];

  const textColors = [
    "text-red-800",
    "text-green-800",
    "text-blue-800",
    "text-yellow-900",
    "text-purple-800",
    "text-pink-800",
    "text-teal-800"
  ];

// // Generate random paragraph related to blog title
const generateRelatedParagraph = (title: string) => {
  const templates = [
    `The topic of "${title}" is very important in today's context. Understanding it helps us see new perspectives.`,
    `When discussing "${title}", many people often overlook crucial details that make a big difference.`,
    `In relation to "${title}", research shows that consistent effort leads to better outcomes over time.`,
    `Considering "${title}", one should also think about the broader implications in various scenarios.`,
    `The challenges around "${title}" are significant, yet they provide opportunities for learning and growth.`,
    `Exploring "${title}" deeply reveals insights that are often missed in casual observation.`,
    `"${title}" affects multiple aspects of life, and recognizing this connection is essential for practical understanding.`
  ];

  const count = Math.floor(Math.random() * 3) + 2; // 2-4 sentences per paragraph
  let paragraph = "";
  for (let i = 0; i < count; i++) {
    paragraph += templates[Math.floor(Math.random() * templates.length)] + " ";
  }
  return paragraph.trim();
};

// Open modal with dynamic, topic-related content
const openModal = (post: Post) => {
  setSelectedPost(post);

  // Start with original post body
  let content = `Original Post:\n${post.body}\n\n`;

  // Add 10 paragraphs related to post title
  for (let i = 1; i <= 10; i++) {
    content += `Paragraph ${i}:\n${generateRelatedParagraph(post.title)}\n\n`;
  }

  setModalContent(content);
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50">
      <Header />

      <div className="max-w-7xl mx-auto p-6 space-y-10">
        {/* Page Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">All Blogs</h1>
          <span className="mt-4 md:mt-0 bg-black text-white px-5 py-2 rounded-lg shadow-lg">
            Supabase CRUD Enabled
          </span>
        </div>

        {/* Create Blog Form */}
        <div className="bg-white shadow-lg border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-700">Create New Blog</h2>

          <input
            className="w-full border border-gray-300 text-black p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
            placeholder="Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full border border-gray-300 text-black p-3 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-rose-300"
            placeholder="Blog Content"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />

          <button
            onClick={() => createPost.mutate()}
            disabled={createPost.isPending}
            className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg shadow-lg transition"
          >
            {createPost.isPending ? "Publishing..." : "Publish"}
          </button>
        </div>

        {/* Blog Grid */}
        {isLoading && <p className="text-center text-gray-500">Loading blogs...</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts?.map((post, idx) => (
            <div
              key={post.id}
              className={`relative flex flex-col justify-between p-6 rounded-xl bg-gradient-to-br ${colors[idx % colors.length]} shadow-lg hover:scale-105 transform transition cursor-pointer`}
            >
              <div onClick={() => openModal(post)}>
                <h2 className={`text-xl font-semibold mb-2 ${textColors[idx % textColors.length]}`}>{post.title}</h2>
                <p className="text-gray-800 whitespace-pre-wrap">{post.body.substring(0, 100)}...</p>
                <p className="text-xs text-gray-500">{new Date(post.created_at).toDateString()}</p>
              </div>

              <button
                onClick={() => deletePost.mutate(post.id)}
                disabled={deletePost.isPending}
                className="mt-4 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 shadow-md"
              >
                {deletePost.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-xl">
            <h2 className="text-3xl font-bold mb-6">{selectedPost.title}</h2>
            <p className="text-gray-800 whitespace-pre-wrap">{modalContent}</p>
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <FAQ />
      <HeroBanner />
      <Footer />
    </div>
  );
}
