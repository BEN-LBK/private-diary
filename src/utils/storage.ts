import { DiaryEntry } from '@/types/diary';

const STORAGE_KEY = 'private-diary-entries';

export const storage = {
  getEntries(): DiaryEntry[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveEntry(entry: DiaryEntry): void {
    if (typeof window === 'undefined') return;
    const entries = this.getEntries();
    const existingIndex = entries.findIndex(e => e.id === entry.id);
    
    if (existingIndex >= 0) {
      entries[existingIndex] = entry;
    } else {
      entries.unshift(entry);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },

  deleteEntry(id: string): void {
    if (typeof window === 'undefined') return;
    const entries = this.getEntries().filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },

  getEntriesByDate(date: Date): DiaryEntry[] {
    const entries = this.getEntries();
    const targetDate = new Date(date).toDateString();
    return entries.filter(entry => 
      new Date(entry.createdAt).toDateString() === targetDate
    );
  },

  getEntriesOnThisDayLastYear(): DiaryEntry[] {
    const entries = this.getEntries();
    const today = new Date();
    const lastYear = today.getFullYear() - 1;
    
    return entries.filter(entry => {
      const entryDate = new Date(entry.createdAt);
      return entryDate.getMonth() === today.getMonth() &&
             entryDate.getDate() === today.getDate() &&
             entryDate.getFullYear() === lastYear;
    });
  },

  getEntriesByYearMonth(year: number, month: number): DiaryEntry[] {
    const entries = this.getEntries();
    return entries.filter(entry => {
      const date = new Date(entry.createdAt);
      return date.getFullYear() === year && date.getMonth() === month;
    });
  },

  getAllDates(): Date[] {
    const entries = this.getEntries();
    return entries.map(e => new Date(e.createdAt));
  },
};
