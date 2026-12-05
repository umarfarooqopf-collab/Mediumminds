import pool from "@/lib/db";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const full_name = formData.get("full_name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const city = formData.get("city") as string;
    const education = formData.get("education") as string;
    const experience = formData.get("experience") as string;
    const skills = formData.get("skills") as string;
    const messageText = formData.get("message") as string;
    const position = formData.get("position") as string;

    if (!full_name || !email || !phone || !position) {
      return Response.json(
        { status: "error", message: "Required fields are missing." },
        { status: 400 }
      );
    }

    await pool.query(
      "INSERT INTO Career_Application (full_name, email, phone, city, education, experience, skills, message, position) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [full_name, email, phone, city || "", education || "", experience || "", skills || "", messageText || "", position]
    );

    return Response.json({
      status: "success",
      message: "Application submitted successfully!",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Database error";
    console.error("Career submission error:", message);
    return Response.json(
      { status: "error", message: "Could not submit application. Please try again." },
      { status: 500 }
    );
  }
}
