import { notFound } from "next/navigation";
import CreatorProfile from "./CreatorProfile";
import { db } from "@/lib/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";

// Server Component fetches data
export default async function PublicProfilePage({
  params,
}: {
  params: { username: string };
}) {
  // Fix for Next.js 15: params is returned as a promise, need to await it
  const { username } = await params;

  const creator = await db.query.user.findFirst({
    where: eq(user.username, username),
    columns: {
      id: true,
      name: true,
      username: true,
      walletAddress: true,
      image: true,
    },
  });

  if (!creator) {
    return notFound();
  }

  // Pass data to Client Component for interactivity
  return <CreatorProfile creator={creator as any} />;
}
