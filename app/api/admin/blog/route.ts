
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

function validPost(body: any) {
  return (
    typeof body.title === "string" &&
    typeof body.slug === "string" &&
    typeof body.content === "string" &&
    typeof body.category === "string" &&
    typeof body.description === "string" &&
    typeof body.seo_title === "string" &&
    typeof body.seo_description === "string" &&
    typeof body.published === "boolean" &&
    body.title.trim() !== "" &&
    body.slug.trim() !== "" &&
    body.content.trim() !== "" &&
    body.category.trim() !== ""
  );
}

function getPostData(body: any) {
  if (!validPost(body)) {
    throw new Error("INVALID_POST_DATA");
  }

  return {
    title: body.title.trim(),
    slug: body.slug.trim(),
    content: body.content.trim(),
    category: body.category.trim(),
    description: body.description.trim(),
    seo_title: body.seo_title.trim(),
    seo_description: body.seo_description.trim(),
    published: body.published,
  };
}

export async function GET() {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ posts: data });
  } catch (error) {
    console.error("Blog fetch error:", error);
    return NextResponse.json(
      { error: "Blog articles load nahi ho sake." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const postData = getPostData(body);
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("blog_posts")
      .insert(postData)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ post: data }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_POST_DATA") {
      return NextResponse.json(
        { error: "Please tamam required fields sahi fill karein." },
        { status: 400 }
      );
    }

    console.error("Blog create error:", error);
    return NextResponse.json(
      { error: "Blog article add nahi ho saka." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (
      (typeof body.id !== "string" && typeof body.id !== "number") ||
      String(body.id).trim() === ""
    ) {
      return NextResponse.json(
        { error: "Valid blog ID required." },
        { status: 400 }
      );
    }

    const postData = getPostData(body);
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("blog_posts")
      .update(postData)
      .eq("id", body.id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "Blog article nahi mila." },
        { status: 404 }
      );
    }

    return NextResponse.json({ post: data });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_POST_DATA") {
      return NextResponse.json(
        { error: "Please tamam required fields sahi fill karein." },
        { status: 400 }
      );
    }

    console.error("Blog update error:", error);
    return NextResponse.json(
      { error: "Blog article update nahi ho saka." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (
      (typeof body.id !== "string" && typeof body.id !== "number") ||
      String(body.id).trim() === ""
    ) {
      return NextResponse.json(
        { error: "Valid blog ID required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", body.id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "Blog article nahi mila." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Blog delete error:", error);
    return NextResponse.json(
      { error: "Blog article delete nahi ho saka." },
      { status: 500 }
    );
  }
}
