import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { sendContactEmails } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, service, description } = body;

    // Validate required fields
    if (!name || !email || !service || !description) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Service, and Description)." },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Generate unique inquiry confirmation code
    const inquiryCode = `ADI-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const timestamp = new Date().toISOString();

    // 1. Persist inquiry into MongoDB Atlas ('Anrika_invo' -> 'inquiries' collection)
    try {
      const db = await getDatabase();
      await db.collection("inquiries").insertOne({
        inquiryCode,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : null,
        company: company ? company.trim() : null,
        service: service.trim(),
        description: description.trim(),
        status: "new",
        source: "anrikadigital.com",
        createdAt: new Date(),
      });
    } catch (dbError) {
      console.error("MongoDB Atlas persistence notice:", dbError);
    }

    // 2. Dispatch luxury email notifications via Gmail SMTP
    try {
      await sendContactEmails({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : undefined,
        company: company ? company.trim() : undefined,
        service: service.trim(),
        description: description.trim(),
        inquiryCode,
      });
    } catch (mailError) {
      console.error("SMTP email dispatch notice:", mailError);
    }

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Your inquiry has been received by ANRIKA DIGITAL INNOVATION creative directors.",
      inquiryCode,
      timestamp,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while submitting your inquiry." },
      { status: 500 }
    );
  }
}
