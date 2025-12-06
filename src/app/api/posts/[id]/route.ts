// import { NextResponse } from "next/server";
// import { createClient } from "@supabase/supabase-js";

// export const dynamic = 'force-dynamic';

// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
// );

// export async function GET(
//   request: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const { id } = params;

//     if (!id) {
//       return NextResponse.json(
//         { success: false, error: "Post ID is required" },
//         { status: 400 }
//       );
//     }

//     const { data: post, error } = await supabase
//       .from("posts")
//       .select("*")
//       .eq("id", id)
//       .single();

//     if (error || !post) {
//       console.error("❌ Error fetching post:", error);
//       return NextResponse.json(
//         { success: false, error: "Post not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       post: {
//         id: post.id,
//         title: post.title,
//         body: post.body,
//         created_at: post.created_at,
//         updated_at: post.updated_at
//       }
//     });

//   } catch (error) {
//     console.error("🔥 Error in GET /api/posts/[id]:", error);
//     return NextResponse.json(
//       { success: false, error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// // ---------------------------
// // UPDATE POST
// // ---------------------------
// export async function PUT(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   const { id } = params;
//   const { title, body } = await req.json();

//   const { data, error } = await supabase
//     .from("posts")
//     .update({ title, body })
//     .eq("id", id)
//     .select()
//     .single();

//   if (error) {
//     return NextResponse.json(
//       { success: false, error: "Failed to update post" },
//       { status: 400 }
//     );
//   }

//   return NextResponse.json({ success: true, post: data });
// }

// // ---------------------------
// // DELETE POST
// // ---------------------------
// export async function DELETE(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   const { id } = params;

//   const { error } = await supabase.from("posts").delete().eq("id", id);

//   if (error) {
//     return NextResponse.json(
//       { success: false, error: "Failed to delete post" },
//       { status: 400 }
//     );
//   }

//   return NextResponse.json({ success: true, message: "Post deleted" });
// }


import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// ---------------------------
// GET POST BY ID
// ---------------------------
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: "Post ID required" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("❌ GET error:", error);
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json({ success: true, post: data }, { status: 200 });
  } catch (err) {
    console.error("🔥 Server GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---------------------------
// UPDATE POST
// ---------------------------
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { title, body } = await req.json();

    if (!title || !body) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("posts")
      .update({ title, body })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("❌ PUT error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to update post" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, post: data }, { status: 200 });
  } catch (err) {
    console.error("🔥 Server PUT error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---------------------------
// DELETE POST
// ---------------------------
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      console.error("❌ DELETE error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to delete post" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Post deleted" });
  } catch (err) {
    console.error("🔥 Server DELETE error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
