// import { NextResponse } from "next/server";
// import { createClient } from "@supabase/supabase-js";

// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
// );

// // GET all posts
// export async function GET() {
//   const { data, error } = await supabase
//     .from("posts")
//     .select("*")
//     .order("created_at", { ascending: false });

//   if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

//   return NextResponse.json({ success: true, posts: data });
// }

// // POST new post
// export async function POST(req: Request) {
//   const { title, body } = await req.json();

//   const { data, error } = await supabase
//     .from("posts")
//     .insert({ title, body })
//     .select()
//     .single();

//   if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

//   return NextResponse.json({ success: true, post: data });
// }
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET all posts
export async function GET() {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) 
    return NextResponse.json(
      { success: false, error: error.message }, 
      { status: 400 }
    );

  return NextResponse.json({ success: true, posts: data });
}

// POST new post
export async function POST(req: Request) {
  const { title, body } = await req.json();

  const { data, error } = await supabase
    .from("posts")
    .insert({ title, body })
    .select()
    .single();

  if (error) 
    return NextResponse.json(
      { success: false, error: error.message }, 
      { status: 400 }
    );

  return NextResponse.json({ success: true, post: data });
}

// DELETE a post by ID
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Post ID is required" },
        { status: 400 }
      );
    }

    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, message: "Post deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting post:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete post" },
      { status: 500 }
    );
  }
}
