"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

type Post = {
  id: string;
  title: string;
  body: string;
  created_at: string;
};

export default function BlogsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchPosts = async () => {
    const res = await fetch("/api/posts/list");
    const data = await res.json();
    setPosts(data.posts);
  };

  const createPost = async () => {
    if (!title || !body) return alert("Title & Body required");
    setLoading(true);

    await fetch("/api/posts/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });

    setLoading(false);
    setTitle("");
    setBody("");
    fetchPosts();
  };

  const deletePost = async (id: string) => {
    if (!confirm("Delete this post permanently?")) return;

    await fetch("/api/posts/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350&q=60')] bg-cover bg-center bg-fixed p-8">
      <div className="backdrop-blur-xl bg-black/40 rounded-3xl max-w-6xl mx-auto p-10 space-y-10 shadow-2xl">

        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold text-white tracking-wide drop-shadow-lg">
            📝 Blog Management
          </h1>

          <Button
            onClick={() => router.push("/dashboard")}
            className="rounded-xl bg-white/20 hover:bg-white/30 text-white backdrop-blur px-6 py-2 shadow-lg"
          >
            ← Back to Dashboard
          </Button>
        </div>

        {/* Create Post */}
        <Card className="p-6 space-y-5 bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl rounded-2xl text-white">
          <h2 className="text-xl font-semibold">Create New Post</h2>

          <div className="grid sm:grid-cols-3 gap-4">
            <input
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-white/30 p-3 rounded-xl bg-white/80 backdrop-blur text-black"
            />

            <input
              placeholder="Enter body text"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="border border-white/30 p-3 rounded-xl bg-white/80 backdrop-blur text-black"
            />

            <Button
              onClick={createPost}
              disabled={loading}
              className="w-full rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-bold shadow-xl"
            >
              {loading ? "Creating..." : "➕ Add Post"}
            </Button>
          </div>
        </Card>

        {/* Posts Grid View */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="p-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl hover:scale-[1.02] transition-all text-white"
            >
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>
              <p className="text-sm text-white/90 line-clamp-3">{post.body}</p>

              <div className="mt-4 flex justify-between items-center text-xs text-gray-200">
                <span>{new Date(post.created_at).toLocaleDateString()}</span>

                <Button
                  onClick={() => deletePost(post.id)}
                  className="rounded-full bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 shadow-md"
                >
                  🗑 Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="text-center text-white text-lg py-8">
            No posts found ☹️
          </p>
        )}
      </div>
    </div>
  );
}
