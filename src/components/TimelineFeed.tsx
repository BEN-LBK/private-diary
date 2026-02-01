'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { DiaryEntry } from '@/types/diary';
import { storage } from '@/utils/storage';
import DiaryCard from './DiaryCard';

interface TimelineFeedProps {
  selectedDate?: Date | null;
  onRefresh?: () => void;
}

const ITEMS_PER_PAGE = 10;

export default function TimelineFeed({ selectedDate, onRefresh }: TimelineFeedProps) {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  const loadEntries = useCallback(() => {
    const allEntries = storage.getEntries();
    
    let filteredEntries = allEntries;
    if (selectedDate) {
      filteredEntries = storage.getEntriesByDate(selectedDate);
    }
    
    const start = 0;
    const end = page * ITEMS_PER_PAGE;
    const paginatedEntries = filteredEntries.slice(start, end);
    
    setEntries(paginatedEntries);
    setHasMore(paginatedEntries.length < filteredEntries.length);
    setIsLoading(false);
  }, [page, selectedDate]);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  // Reset when selected date changes
  useEffect(() => {
    setPage(1);
    setEntries([]);
  }, [selectedDate]);

  // Infinite scroll observer
  useEffect(() => {
    if (isLoading || !hasMore) return;

    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsLoading(true);
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.1 }
    );

    if (lastItemRef.current) {
      observerRef.current.observe(lastItemRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [isLoading, hasMore, entries]);

  const handleEntryDeleted = () => {
    loadEntries();
    onRefresh?.();
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <p className="text-lg">还没有日记</p>
        <p className="text-sm mt-1">{selectedDate ? '这一天还没有记录' : '写下你的第一篇日记吧！'}</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200">
      {selectedDate && (
        <div className="bg-blue-50 px-4 py-2 text-sm text-blue-700 flex items-center justify-between">
          <span>
            显示 {selectedDate.toLocaleDateString('zh-CN')} 的日记
          </span>
          <button 
            onClick={() => window.location.reload()}
            className="text-blue-600 hover:underline"
          >
            查看全部
          </button>
        </div>
      )}

      {entries.map((entry, index) => (
        <div
          key={entry.id}
          ref={index === entries.length - 1 ? lastItemRef : undefined}
        >
          <DiaryCard entry={entry} onDelete={handleEntryDeleted} />
        </div>
      ))}

      {isLoading && (
        <div className="p-4 text-center">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-500"></div>
        </div>
      )}

      {!hasMore && entries.length > 0 && (
        <div className="p-4 text-center text-gray-400 text-sm">
          没有更多日记了
        </div>
      )}
    </div>
  );
}
