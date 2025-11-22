const HISTORY_KEY = "ai_kidney_history";

export function saveToHistory(entry) {
  const old = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  const updated = [entry, ...old].slice(0, 20); // آخر 20 تحليل
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}

export function getHistory() {
  return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
