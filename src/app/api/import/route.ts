import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  const { data, error } = await supabase.from("posts").insert(
    posts.map((p: any) => ({
      title: p.title,
      body: p.body,
    }))
  );

  if (error) return NextResponse.json({ error }, { status: 400 });

  return NextResponse.json({ message: "Imported!", data });
}
