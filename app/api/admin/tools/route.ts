
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { createClient } from "@supabase/supabase-js";

async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  const secret = process.env.AUTH_SECRET;

  if (!token || !secret) return false;

  try {
    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key);
    return payload.role === "admin";
  } catch {
    return false;
  }
}

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error("Supabase environment variables missing.");
  }

  return createClient(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function validTool(body: any) {
  return (
    typeof body.name === "string" &&
    typeof body.slug === "string" &&
    typeof body.category === "string" &&
    typeof body.description === "string" &&
    typeof body.icon === "string" &&
    typeof body.website_url === "string" &&
    typeof body.pricing_type === "string" &&
    ["Free", "Freemium", "Paid"].includes(body.pricing_type) &&
    body.name.trim() !== "" &&
    body.slug.trim() !== "" &&
    body.category.trim() !== "" &&
    body.description.trim() !== "" &&
    body.icon.trim() !== "" &&
    body.website_url.trim() !== ""
  );
}

async function getToolData(request: NextRequest) {
  const body = await request.json();

  if (!validTool(body)) {
    throw new Error("INVALID_TOOL_DATA");
  }

  return {
    name: body.name.trim(),
    slug: body.slug.trim(),
    category: body.category.trim(),
    description: body.description.trim(),
    icon: body.icon.trim(),
    website_url: body.website_url.trim(),
    pricing_type: body.pricing_type,
  };
}

export async function GET() {
  if (!(await verifyAdmin())) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("ai_tools")
      .select("*")
      .order("name", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ tools: data });
  } catch (error) {
    console.error("AI tools fetch error:", error);

    return NextResponse.json(
      { error: "AI tools load nahi ho sake." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await verifyAdmin())) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const toolData = await getToolData(request);
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("ai_tools")
      .insert(toolData)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(
      { tool: data },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_TOOL_DATA") {
      return NextResponse.json(
        { error: "Please tamam fields sahi fill karein." },
        { status: 400 }
      );
    }

    console.error("AI tool create error:", error);

    return NextResponse.json(
      { error: "AI tool add nahi ho saka." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await verifyAdmin())) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    if (
      (typeof body.id !== "string" && typeof body.id !== "number") ||
      String(body.id).trim() === ""
    ) {
      return NextResponse.json(
        { error: "Valid tool ID required." },
        { status: 400 }
      );
    }

    const toolData = await getToolData(
      new NextRequest(request.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
    );

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("ai_tools")
      .update(toolData)
      .eq("id", body.id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "AI tool nahi mili." },
        { status: 404 }
      );
    }

    return NextResponse.json({ tool: data });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_TOOL_DATA") {
      return NextResponse.json(
        { error: "Please tamam fields sahi fill karein." },
        { status: 400 }
      );
    }

    console.error("AI tool update error:", error);

    return NextResponse.json(
      { error: "AI tool update nahi ho saki." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await verifyAdmin())) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    if (
      (typeof body.id !== "string" && typeof body.id !== "number") ||
      String(body.id).trim() === ""
    ) {
      return NextResponse.json(
        { error: "Valid tool ID required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("ai_tools")
      .delete()
      .eq("id", body.id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "AI tool nahi mili." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("AI tool delete error:", error);

    return NextResponse.json(
      { error: "AI tool delete nahi ho saki." },
      { status: 500 }
    );
  }
}
