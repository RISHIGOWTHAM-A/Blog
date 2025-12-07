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
import { supabase } from "@/lib/supabaseClient";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "Missing post id" }, { status: 400 });
  }

  const { error } = await supabase
    .from("posts")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
