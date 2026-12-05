import { cookies } from "next/headers";

// Credentials come from the environment (e.g. .env.local), never from source control.
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";
const SESSION_TOKEN = "mm_admin_authenticated_2024";
const COOKIE_NAME = "mm_admin_session";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (ADMIN_PASSWORD && email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const cookieStore = await cookies();
      cookieStore.set(COOKIE_NAME, SESSION_TOKEN, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24, // 24 hours
      });

      return Response.json({ success: true, message: "Login successful" });
    }

    return Response.json({ success: false, message: "Invalid email or password" }, { status: 401 });
  } catch {
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
  return Response.json({ success: true, message: "Logged out" });
}
