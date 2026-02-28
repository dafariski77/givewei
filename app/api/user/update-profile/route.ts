import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, username, image } = await req.json();

    // Build update object dynamically
    const updateData: Record<string, any> = {
      updatedAt: new Date(),
    };

    if (name && typeof name === "string" && name.length >= 2) {
      updateData.name = name;
    }

    if (username && typeof username === "string") {
      // Check uniqueness
      const existing = await db.query.user.findFirst({
        where: eq(user.username, username),
      });
      if (existing && existing.id !== session.user.id) {
        return NextResponse.json(
          { error: "Username already taken" },
          { status: 409 },
        );
      }
      updateData.username = username;
    }

    if (image !== undefined) {
      // image can be a base64 data URI string or null to remove
      updateData.image = image;
    }

    await db.update(user).set(updateData).where(eq(user.id, session.user.id));

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error: any) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
