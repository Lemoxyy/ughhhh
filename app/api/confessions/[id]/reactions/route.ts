import { getSupabase } from "@/lib/supabase";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = getSupabase();
    const { id } = await params;
    const { emoji } = await request.json();

    if (!emoji) {
      return NextResponse.json({ error: "Emoji is required" }, { status: 400 });
    }

    // Get the confession
    const { data: confession, error: fetchError } = await supabase
      .from("confessions")
      .select("reactions")
      .eq("id", id)
      .single();

    if (fetchError) {
      return NextResponse.json(
        { error: "Confession not found" },
        { status: 404 },
      );
    }

    // Update reactions
    const reactions = confession?.reactions || {};
    reactions[emoji] = (reactions[emoji] || 0) + 1;

    const { data, error } = await supabase
      .from("confessions")
      .update({ reactions })
      .eq("id", id)
      .select();

    if (error) {
      return NextResponse.json(
        { error: "Failed to add reaction" },
        { status: 500 },
      );
    }

    return NextResponse.json(data[0], { status: 200 });
  } catch (error) {
    console.error("Error adding reaction:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
