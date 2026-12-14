import { NextResponse } from "next/server";
import { getApplications } from "@/lib/careers-db";
import { ApplicationStatus } from "@/types/careers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status") as ApplicationStatus | null;

    const applications = getApplications(statusParam || undefined);

    return NextResponse.json({
      success: true,
      applications,
      total: applications.length,
    });
  } catch (error) {
    console.error("Error fetching candidate applications:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load candidate applications." },
      { status: 500 }
    );
  }
}
