import { getCodeforcesProfile } from "@/services/coding-profiles/codeforces";
import { profileErrorResponse } from "@/lib/api/profile-response";

export async function GET() {
  try {
    const profile = await getCodeforcesProfile();
    return Response.json({ success: true, profile });
  } catch (error) {
    return profileErrorResponse("codeforces", error, "Codeforces statistics are temporarily unavailable.");
  }
}
