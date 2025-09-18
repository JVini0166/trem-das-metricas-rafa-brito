import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const backendUrl = process.env.BACKEND_URL;

    // Mocked response if no backend is configured
    if (!backendUrl) {
      const mock = [
        {
          workspaceId: 1,
          name: "Mentorias",
          city: "São Paulo",
          state: "SP",
          cnpj: "00.000.000/0000-00",
          users: [
            {
              userId: 101,
              fullName: "rafabri7o",
              email: "rafa@example.com",
              role: "MEMBER",
              status: "active",
            },
          ],
        },
      ];
      return NextResponse.json(mock);
    }

    const token = getCookie(request, "token");
    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const res = await fetch(`${backendUrl}/api/workspaces/listUsers`, {
      headers: { 
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { message: "Failed to fetch users", details: safeParse(text) },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { message: "Unexpected error", details: toErrorMessage(err) },
      { status: 500 }
    );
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


