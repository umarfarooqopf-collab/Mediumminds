import pool from "@/lib/db";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const full_name = formData.get("full_name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const type = formData.get("type") as string;
    const message = formData.get("message") as string;

    if (!full_name || !email || !phone || !type || !message) {
      return Response.json(
        { status: "error", message: "All fields are required." },
        { status: 400 }
      );
    }

    await pool.query(
      "INSERT INTO applications (full_name, email, phone, type, message) VALUES (?, ?, ?, ?, ?)",
      [full_name, email, phone, type, message]
    );

    return Response.json({
      status: "success",
      message: "Application submitted successfully!",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Database error";
    console.error("Application submission error:", message);
    return Response.json(
      { status: "error", message: "Could not submit application. Please try again." },
      { status: 500 }
    );
  }
}
