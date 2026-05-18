const KEY = "solargy_saved";

export function getSavedIds(): number[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function isSaved(id: number): boolean {
  return getSavedIds().includes(id);
}

export function toggleSaved(id: number): boolean {
  const ids = getSavedIds();
  const idx = ids.indexOf(id);
  let next: number[];
  if (idx === -1) {
    next = [...ids, id];
  } else {
    next = ids.filter((i) => i !== id);
  }
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("solargy-saved-changed"));
  return next.includes(id);
}
