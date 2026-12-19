import { getHackerRankProfile } from "@/services/coding-profiles/hackerrank";
import { profileErrorResponse } from "@/lib/api/profile-response";

export async function GET() {
  try {
    const profile = await getHackerRankProfile();
    return Response.json({ success: true, profile });
  } catch (error) {
    return profileErrorResponse("hackerrank", error, "HackerRank statistics are temporarily unavailable.");
  }
}
