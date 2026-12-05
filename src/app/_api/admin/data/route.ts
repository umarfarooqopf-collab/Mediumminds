import { cookies } from "next/headers";
import { type NextRequest } from "next/server";
import pool from "@/lib/db";

const SESSION_TOKEN = "mm_admin_authenticated_2024";
const COOKIE_NAME = "mm_admin_session";

const ALLOWED_TABLES: Record<string, string> = {
  applications: "applications",
  career_applications: "Career_Application",
  contacts: "contacts",
};

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME);
  return session?.value === SESSION_TOKEN;
}

export async function GET(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const wantCounts = searchParams.get("counts");

  try {
    if (wantCounts === "true") {
      const countsResult: Record<string, number> = {};
      for (const [key, tableName] of Object.entries(ALLOWED_TABLES)) {
        try {
          const [rows] = await pool.query(`SELECT COUNT(*) as count FROM \`${tableName}\``);
          countsResult[key] = (rows as Array<{ count: number }>)[0].count;
        } catch {
          countsResult[key] = 0;
        }
      }
      return Response.json({ success: true, counts: countsResult });
    }

    const table = searchParams.get("table");
    if (!table || !ALLOWED_TABLES[table]) {
      return Response.json({ success: false, message: "Invalid table parameter" }, { status: 400 });
    }

    const tableName = ALLOWED_TABLES[table];
    const [rows] = await pool.query(`SELECT * FROM \`${tableName}\` ORDER BY id DESC LIMIT 500`);
    return Response.json({ success: true, data: rows });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Database error";
    return Response.json({ success: false, message }, { status: 500 });
  }
}
