export function parseJsonBody(body: Buffer | null): unknown | null {
  if (!body) return null;

  try {
    return JSON.parse(body.toString("utf-8"));
  } catch {
    throw new Error("invalid JSON body");
  }
}
