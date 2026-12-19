import { getLeetCodeProfile } from "@/services/coding-profiles/leetcode";
import { profileErrorResponse } from "@/lib/api/profile-response";

export async function GET() {
  try {
    const profile = await getLeetCodeProfile();
    return Response.json({ success: true, profile });
  } catch (error) {
    return profileErrorResponse("leetcode", error, "LeetCode statistics are temporarily unavailable.");
  }
}
