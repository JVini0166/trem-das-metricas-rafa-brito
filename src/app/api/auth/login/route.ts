import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const backendUrl = process.env.BACKEND_URL;

    // Mocked login if no backend configured
    if (!backendUrl) {
      const response = NextResponse.json({ ok: true, mocked: true });
      response.cookies.set("token", "mock-token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    const body = await request.json().catch(() => ({}));
    const res = await fetch(`${backendUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { message: "Login failed", details: safeParse(text) },
        { status: res.status }
      );
    }

    const data = await res.json();
    const token: string | undefined = data?.token;
    if (!token) {
      return NextResponse.json(
        { message: "Invalid login response" },
        { status: 502 }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      { message: "Unexpected error", details: toErrorMessage(err) },
      { status: 500 }
    );
  }
}

function safeParse(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function toErrorMessage(err: unknown) {
  if (err instanceof Error) return err.message;
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}



