import { NextResponse } from "next/server";

/**
 * Server-side Admin Authentication Endpoint
 * Strictly compares against the ADMIN_PASSCODE environment variable on the server.
 * Passcode is never exposed to client-side bundles.
 */
export async function POST(request: Request) {
  try {
    const { passcode } = await request.json();
    const serverPasscode = process.env.ADMIN_PASSCODE;

    if (!serverPasscode) {
      console.warn("[Admin Auth] ADMIN_PASSCODE is not defined in environment variables (.env.local).");
      return NextResponse.json(
        { success: false, error: "ADMIN_PASSCODE is not configured on the server." },
        { status: 500 }
      );
    }

    if (!passcode || typeof passcode !== "string") {
      return NextResponse.json(
        { success: false, error: "Please enter the admin passcode." },
        { status: 400 }
      );
    }

    if (passcode.trim() === serverPasscode.trim()) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { success: false, error: "Incorrect Atelier Passcode." },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
