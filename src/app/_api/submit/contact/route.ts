import pool from "@/lib/db";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    if (!name || !email || !message) {
      return Response.json(
        { status: "error", message: "All fields are required." },
        { status: 400 }
      );
    }

    await pool.query(
      "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
      [name, email, message]
    );

    return Response.json({
      status: "success",
      message: "Message sent successfully!",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Database error";
    console.error("Contact submission error:", message);
    return Response.json(
      { status: "error", message: "Could not send message. Please try again." },
      { status: 500 }
    );
  }
}
