import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const backendUrl = process.env.BACKEND_URL;

    // Mocked auth if no backend configured
    if (!backendUrl) {
      return NextResponse.json({
        authenticated: true,
        user: { id: 1, name: "Mock User", email: "mock@example.com" },
      });
    }

    const token = getCookie(request, "token");
    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    const res = await fetch(`${backendUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }
    const data = await res.json();
    return NextResponse.json({ authenticated: true, user: data });
  } catch (err) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
}

function getCookie(request: Request, name: string) {
  const cookie = request.headers.get("cookie");
  if (!cookie) return undefined;
  const parts = cookie.split(/;\s*/);
  for (const part of parts) {
    const [key, ...rest] = part.split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}



