'use client';

import { useState, useCallback } from 'react';
import ComposeBox from '@/components/ComposeBox';
import TimelineFeed from '@/components/TimelineFeed';
import Calendar from '@/components/Calendar';
import OnThisDayLastYear from '@/components/OnThisDayLastYear';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEntryCreated = useCallback(() => {
    setRefreshKey(prev => prev + 1);
  }, []);

  const handleDateSelect = useCallback((date: Date) => {
    setSelectedDate(date);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            私密日记
          </h1>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSelectedDate(null)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              title="查看全部"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
            
            <button className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto">
        {/* Compose Box */}
        <ComposeBox onEntryCreated={handleEntryCreated} />

        {/* On This Day Last Year */}
        <OnThisDayLastYear />

        {/* Calendar */}
        <div className="p-4">
          <Calendar onDateSelect={handleDateSelect} selectedDate={selectedDate} />
        </div>

        {/* Timeline Feed */}
        <TimelineFeed 
          key={refreshKey} 
          selectedDate={selectedDate}
          onRefresh={handleEntryCreated}
        />
      </div>

      {/* Floating Action Button (Mobile) */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        <p>私密日记 · 你的私人空间</p>
        <p className="mt-1">数据存储在本地浏览器中</p>
      </footer>
    </div>
  );
}
