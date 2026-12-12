import { NextResponse } from "next/server";
import { getJobById, updateJob, deleteJob } from "@/lib/careers-db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const job = getJobById(id);

    if (!job) {
      return NextResponse.json(
        { success: false, error: "Job opening not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, job });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve job opening." },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updated = updateJob(id, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Job opening not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Job opening updated successfully.",
      job: updated,
    });
  } catch (error) {
    console.error("Error updating job:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update job opening." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = deleteJob(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Job opening not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Job opening deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting job:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete job opening." },
      { status: 500 }
    );
  }
}
