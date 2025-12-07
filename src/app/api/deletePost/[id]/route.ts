// import { NextResponse } from 'next/server';
// import { supabase } from '@/lib/supabaseClient';

// export async function DELETE(
//   _request: Request,
//   { params }: { params: { id: string } }
// ) {
//   const id = params.id;

//   if (!id) {
//     return NextResponse.json({ error: 'Missing post id' }, { status: 400 });
//   }

//   const { error } = await supabase.from('posts').delete().eq('id', id);

//   if (error) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }

//   return NextResponse.json({ success: true });
// }


import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// DELETE /api/deletePost/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  try {
    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}