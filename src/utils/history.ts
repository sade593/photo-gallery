// src/utils/history.ts

const HISTORY_KEY = 'photo_search_history';

/**
 * Reads the search history from localStorage.
 * @returns An array of search terms.
 */
export const getHistory = (): string[] => {
  const historyJson = localStorage.getItem(HISTORY_KEY);
  return historyJson ? JSON.parse(historyJson) : [];
};

/**
 * Adds a new term to the search history, avoiding duplicates.
 * @param term The search term to add.
 */
export const addToHistory = (term: string) => {
  if (!term) return;
  const history = getHistory();
  // Use a Set to easily handle uniqueness and keep the most recent search at the top.
  const historySet = new Set([term.toLowerCase(), ...history]);
  // Convert back to an array and save to localStorage.
  localStorage.setItem(HISTORY_KEY, JSON.stringify(Array.from(historySet)));
};