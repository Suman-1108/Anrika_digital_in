import { NextResponse } from "next/server";
import { getJobs, createJob } from "@/lib/careers-db";
import { JobOpening } from "@/types/careers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true";

    const jobs = getJobs(includeAll);
    return NextResponse.json({
      success: true,
      jobs,
      total: jobs.length,
    });
  } catch (error) {
    console.error("Error retrieving jobs:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch job openings." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      department,
      location,
      type,
      experience,
      salary,
      summary,
      responsibilities,
      requirements,
      status,
    } = body;

    if (!title || !department || !location || !type || !summary) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required job fields: title, department, location, type, and summary are required.",
        },
        { status: 400 }
      );
    }

    const cleanResponsibilities = Array.isArray(responsibilities)
      ? responsibilities.filter((r) => typeof r === "string" && r.trim().length > 0)
      : typeof responsibilities === "string"
      ? responsibilities.split("\n").filter((r) => r.trim().length > 0)
      : [];

    const cleanRequirements = Array.isArray(requirements)
      ? requirements.filter((r) => typeof r === "string" && r.trim().length > 0)
      : typeof requirements === "string"
      ? requirements.split("\n").filter((r) => r.trim().length > 0)
      : [];

    const newJob = createJob({
      title: title.trim(),
      department,
      location: location.trim(),
      type: type.trim(),
      experience: experience ? experience.trim() : "Not specified",
      salary: salary ? salary.trim() : "Competitive",
      summary: summary.trim(),
      responsibilities: cleanResponsibilities,
      requirements: cleanRequirements,
      status: status === "draft" || status === "closed" ? status : "active",
    });

    return NextResponse.json({
      success: true,
      message: "Job opening created successfully.",
      job: newJob,
    });
  } catch (error) {
    console.error("Error creating job opening:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create new job opening." },
      { status: 500 }
    );
  }
}
