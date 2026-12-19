export function profileErrorResponse(
  platform: string,
  error: unknown,
  message: string,
): Response {
  console.error(`${platform} profile request failed:`, error);

  return Response.json(
    { success: false, message },
    { status: 502 },
  );
}
