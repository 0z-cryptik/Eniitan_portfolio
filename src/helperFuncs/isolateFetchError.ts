export function isolateFetchError(error: unknown): string {
  // 2. Network/DNS reachability failure (fetch blocked, host unreachable, or DNS failed)
  if (error instanceof TypeError) {
    return "Unable to reach the server on your current network. Try switching to a different network (e.g., mobile data) or disabling any active VPN/ad-blocker.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected server error occurred. Please try again later.";
}
