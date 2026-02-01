'use client';

import { useState } from 'react';
import { DiaryEntry, MOODS } from '@/types/diary';
import { storage } from '@/utils/storage';

interface DiaryCardProps {
  entry: DiaryEntry;
  onDelete?: () => void;
}

export default function DiaryCard({ entry, onDelete }: DiaryCardProps) {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const mood = MOODS.find(m => m.value === entry.mood);
  const date = new Date(entry.createdAt);
  
  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
    });
  };

  const formatFullDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDelete = () => {
    if (confirm('确定要删除这条日记吗？')) {
      storage.deleteEntry(entry.id);
      onDelete?.();
    }
  };

  const openImageModal = (image: string) => {
    setSelectedImage(image);
    setIsImageModalOpen(true);
  };

  return (
    <>
      <article className="bg-white border-b border-gray-200 p-4 hover:bg-gray-50 transition-colors">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0" />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-gray-900">我</span>
              <span className="text-gray-500 text-sm">·</span>
              <time className="text-gray-500 text-sm" title={formatFullDate(date)}>
                {formatDate(date)}
              </time>
              {mood && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${mood.color}`}>
                  {mood.emoji} {mood.label}
                </span>
              )}
            </div>

            <p className="text-gray-900 whitespace-pre-wrap break-words leading-relaxed">
              {entry.content}
            </p>

            {/* Images */}
            {entry.images.length > 0 && (
              <div className={`grid gap-2 mt-3 ${
                entry.images.length === 1 ? 'grid-cols-1' :
                entry.images.length === 2 ? 'grid-cols-2' :
                'grid-cols-2'
              }`}>
                {entry.images.slice(0, 4).map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`relative rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity ${
                      entry.images.length === 1 ? 'aspect-video' : 'aspect-square'
                    }`}
                    onClick={() => openImageModal(img)}
                  >
                    <img src={img} alt={`Diary image ${idx + 1}`} className="w-full h-full object-cover" />
                    {idx === 3 && entry.images.length > 4 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-lg font-bold">
                        +{entry.images.length - 4}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between mt-3 text-gray-500">
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-1 hover:text-blue-500 transition-colors group">
                  <svg className="w-5 h-5 group-hover:bg-blue-50 rounded-full p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </button>
                
                <button className="flex items-center gap-1 hover:text-green-500 transition-colors group">
                  <svg className="w-5 h-5 group-hover:bg-green-50 rounded-full p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                
                <button className="flex items-center gap-1 hover:text-red-500 transition-colors group">
                  <svg className="w-5 h-5 group-hover:bg-red-50 rounded-full p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              <button 
                onClick={handleDelete}
                className="text-gray-400 hover:text-red-500 transition-colors"
                title="删除"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Image Modal */}
      {isImageModalOpen && selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsImageModalOpen(false)}
        >
          <button 
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            onClick={() => setIsImageModalOpen(false)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img 
            src={selectedImage} 
            alt="Full size" 
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
