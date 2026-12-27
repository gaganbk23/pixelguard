// One deadline per "Generate image" click, shared by the browser and the server.
export const CLIENT_LIMIT_MS = 60_000;
export const RENDER_MARGIN_MS = 300;
export const SERVER_LIMIT_MS = 57_000;
export const PROMPT_LIMIT_MS = 12_000;
export const IMAGE_LIMIT_MS = 45_000;
export const RESPOND_RESERVE_MS = 3_000;
export const TIMEOUT_MESSAGE = 'Image generation exceeded the 30-second limit. Please try again later.';

export class DeadlineError extends Error {
  constructor() { super(TIMEOUT_MESSAGE); this.name = 'DeadlineError'; }
}

// Runs a task under one timer. It rejects at the limit even if the task ignores the abort signal.
export async function withDeadline<T>(ms: number, task: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const expired = new Promise<never>((_, reject) => {
    // Reject first, so the deadline is reported rather than the abort it causes.
    timer = setTimeout(() => { reject(new DeadlineError()); controller.abort(); }, Math.max(0, ms));
  });
  try { return await Promise.race([task(controller.signal), expired]); }
  finally { clearTimeout(timer); }
}
