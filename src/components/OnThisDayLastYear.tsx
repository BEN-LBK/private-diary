'use client';

import { useState, useEffect } from 'react';
import { DiaryEntry } from '@/types/diary';
import { storage } from '@/utils/storage';
import DiaryCard from './DiaryCard';

export default function OnThisDayLastYear() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const loadEntries = () => {
      const lastYearEntries = storage.getEntriesOnThisDayLastYear();
      setEntries(lastYearEntries);
    };

    loadEntries();
    // Check every minute for updates
    const interval = setInterval(loadEntries, 60000);
    return () => clearInterval(interval);
  }, []);

  if (entries.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-xl p-4 mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-purple-900">去年今日</h3>
            <p className="text-sm text-purple-600">
              你在 {entries.length} 年前的今天写下了 {entries.length} 条日记
            </p>
          </div>
        </div>
        
        <svg 
          className={`w-5 h-5 text-purple-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          {entries.map(entry => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
