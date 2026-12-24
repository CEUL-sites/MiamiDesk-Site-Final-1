/**
 * After a deploy, an open tab asks for page files that no longer exist, and a
 * dropped connection does the same. Reload once to pick up the new build. The
 * timestamp stops a loop when the file is missing for another reason; then the
 * error is passed on so the caller can keep or show something useful.
 */
const KEY = "hp_chunk_reload";
const GUARD_MS = 60_000;

export function shouldReloadForChunk(last: number, now: number, online: boolean): boolean {
  return online && now - last >= GUARD_MS;
}

export async function loadChunk<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (error) {
    let reload = false;
    try {
      const now = Date.now();
      reload = shouldReloadForChunk(Number(sessionStorage.getItem(KEY) || 0), now, navigator.onLine !== false);
      if (reload) sessionStorage.setItem(KEY, String(now));
    } catch {
      reload = false; // no storage means no loop guard, so do not reload
    }
    if (!reload) throw error;
    window.location.reload();
    return new Promise<T>(() => {}); // the page is on its way out
  }
}
