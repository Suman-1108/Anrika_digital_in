import { NextResponse } from "next/server";
import { createApplication } from "@/lib/careers-db";
import { getDatabase } from "@/lib/mongodb";
import { sendApplicationEmails } from "@/lib/mail";
import { appendApplicationToGoogleSheet } from "@/lib/google-sheets";
import fs from "fs";
import path from "path";

const RESUMES_DIR = path.join(process.cwd(), "public", "uploads", "resumes");

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let jobId = "";
    let jobTitle = "";
    let fullName = "";
    let email = "";
    let phone = "";
    let portfolio = "";
    let experience = "";
    let coverNote = "";

    let resumeUrl = "";
    let resumeName = "";
    let resumeFilePath = "";

    // 1. Handle multipart/form-data (with file upload) or JSON
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      jobId = (formData.get("jobId") as string) || "general-application";
      jobTitle = (formData.get("jobTitle") as string) || "Spontaneous Application";
      fullName = (formData.get("fullName") as string) || "";
      email = (formData.get("email") as string) || "";
      phone = (formData.get("phone") as string) || "";
      portfolio = (formData.get("portfolio") as string) || "";
      experience = (formData.get("experience") as string) || "";
      coverNote = (formData.get("coverNote") as string) || "";

      const file = formData.get("resume") as File | null;
      if (file && typeof file === "object" && file.size > 0) {
        // Enforce 10MB limit
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { success: false, error: "Resume file size exceeds the 10MB limit." },
            { status: 400 }
          );
        }

        // Validate allowed file extensions
        const originalName = file.name || "resume.pdf";
        const ext = path.extname(originalName).toLowerCase();
        const allowedExts = [".pdf", ".doc", ".docx", ".rtf", ".txt"];
        if (!allowedExts.includes(ext)) {
          return NextResponse.json(
            { success: false, error: "Invalid file type. Allowed formats: PDF, DOC, DOCX." },
            { status: 400 }
          );
        }

        // Ensure directory exists
        if (!fs.existsSync(RESUMES_DIR)) {
          fs.mkdirSync(RESUMES_DIR, { recursive: true });
        }

        const cleanBaseName = path
          .basename(originalName, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "_")
          .substring(0, 40);
        const uniqueFileName = `${Date.now()}-${cleanBaseName}${ext}`;
        resumeFilePath = path.join(RESUMES_DIR, uniqueFileName);

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs.writeFileSync(resumeFilePath, buffer);

        resumeUrl = `/uploads/resumes/${uniqueFileName}`;
        resumeName = originalName;
      }
    } else {
      const body = await request.json();
      jobId = body.jobId || "general-application";
      jobTitle = body.jobTitle || "Spontaneous Application";
      fullName = body.fullName || "";
      email = body.email || "";
      phone = body.phone || "";
      portfolio = body.portfolio || "";
      experience = body.experience || "";
      coverNote = body.coverNote || "";
      resumeUrl = body.resumeUrl || "";
      resumeName = body.resumeName || "";
    }

    // Validate essential required fields
    if (!fullName || !email || !portfolio) {
      return NextResponse.json(
        {
          success: false,
          error: "Full name, email address, and portfolio/GitHub URL are required.",
        },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // 2. Create Candidate Application in persistent store
    const application = createApplication({
      jobId: jobId.trim(),
      jobTitle: jobTitle.trim(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : "",
      portfolio: portfolio.trim(),
      experience: experience ? experience.trim() : "Not specified",
      coverNote: coverNote ? coverNote.trim() : "",
      resumeUrl: resumeUrl || undefined,
      resumeName: resumeName || undefined,
    });

    // 3. Persist into MongoDB Atlas ('Anrika_invo' -> 'applications')
    try {
      const db = await getDatabase();
      await db.collection("applications").insertOne({
        ...application,
        mongoCreatedAt: new Date(),
      });
    } catch (dbError) {
      console.error("MongoDB Atlas application save notice:", dbError);
    }

    // 4. Dispatch Email Notifications via Gmail SMTP (with attached resume)
    try {
      await sendApplicationEmails({
        id: application.id,
        fullName: application.fullName,
        email: application.email,
        phone: application.phone,
        jobTitle: application.jobTitle,
        portfolio: application.portfolio || "",
        experience: application.experience,
        coverNote: application.coverNote,
        resumeUrl: application.resumeUrl,
        resumeName: application.resumeName,
        resumeFilePath: resumeFilePath || undefined,
      });
    } catch (mailError) {
      console.error("SMTP email dispatch notice for application:", mailError);
    }

    // 5. Synchronize with Google Sheet
    try {
      await appendApplicationToGoogleSheet({
        id: application.id,
        fullName: application.fullName,
        email: application.email,
        phone: application.phone,
        jobTitle: application.jobTitle,
        experience: application.experience,
        portfolio: application.portfolio || "",
        resumeUrl: application.resumeUrl,
        resumeName: application.resumeName,
        coverNote: application.coverNote,
        status: application.status,
        createdAt: application.createdAt,
      });
    } catch (sheetError) {
      console.error("Google Sheets append notice:", sheetError);
    }

    return NextResponse.json({
      success: true,
      message: `Your application dossier for '${application.jobTitle}' has been successfully transmitted.`,
      applicationId: application.id,
      resumeUrl: application.resumeUrl,
      timestamp: application.createdAt,
    });
  } catch (error) {
    console.error("Error creating candidate application:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while transmitting your dossier." },
      { status: 500 }
    );
  }
}
