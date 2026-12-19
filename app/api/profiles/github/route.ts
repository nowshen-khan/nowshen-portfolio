import { getGitHubProfile } from "@/services/coding-profiles/github";
import { profileErrorResponse } from "@/lib/api/profile-response";

export async function GET() {
  try {
    const profile = await getGitHubProfile();
    return Response.json({ success: true, profile });
  } catch (error) {
    return profileErrorResponse("github", error, "GitHub statistics are temporarily unavailable.");
  }
}
