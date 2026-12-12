import { NextResponse } from "next/server";
import { updateApplication, deleteApplication } from "@/lib/careers-db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, adminNotes } = body;

    const updated = updateApplication(id, { status, adminNotes });
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Application dossier not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Application updated successfully.",
      application: updated,
    });
  } catch (error) {
    console.error("Error updating application:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update candidate application." },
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
    const deleted = deleteApplication(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Application dossier not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Application dossier deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting application:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete application dossier." },
      { status: 500 }
    );
  }
}
