import { getSupabase } from "@/lib/supabase";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = getSupabase();
    const { id } = await params;
    const { content } = await request.json();

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 },
      );
    }

    // Get the confession
    const { data: confession, error: fetchError } = await supabase
      .from("confessions")
      .select("replies")
      .eq("id", id)
      .single();

    if (fetchError) {
      return NextResponse.json(
        { error: "Confession not found" },
        { status: 404 },
      );
    }

    // Create new reply
    const newReply = {
      id: uuidv4(),
      content: content.trim(),
      created_at: new Date().toISOString(),
    };

    const replies = confession?.replies || [];
    replies.push(newReply);

    const { data, error } = await supabase
      .from("confessions")
      .update({ replies })
      .eq("id", id)
      .select();

    if (error) {
      return NextResponse.json(
        { error: "Failed to add reply" },
        { status: 500 },
      );
    }

    return NextResponse.json(newReply, { status: 201 });
  } catch (error) {
    console.error("Error adding reply:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
