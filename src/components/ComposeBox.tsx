'use client';

import { useState, useRef, useCallback } from 'react';
import { MOODS, Mood } from '@/types/diary';
import { storage } from '@/utils/storage';
import { v4 as uuidv4 } from 'uuid';

interface ComposeBoxProps {
  onEntryCreated?: () => void;
}

export default function ComposeBox({ onEntryCreated }: ComposeBoxProps) {
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState<Mood>('neutral');
  const [images, setImages] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const MAX_CHARS = 2000;
  const remainingChars = MAX_CHARS - content.length;

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string].slice(0, 4));
        };
        reader.readAsDataURL(file);
      }
    });
  }, []);

  const removeImage = useCallback((index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  }, []);

  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) return;
    
    setIsSubmitting(true);
    
    const entry = {
      id: uuidv4(),
      content: content.trim(),
      mood: selectedMood,
      images,
      createdAt: new Date().toISOString(),
    };

    storage.saveEntry(entry);
    
    // Reset form
    setContent('');
    setSelectedMood('neutral');
    setImages([]);
    setIsExpanded(false);
    
    setIsSubmitting(false);
    onEntryCreated?.();
  };

  const selectedMoodData = MOODS.find(m => m.value === selectedMood);

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0" />
        
        <div className="flex-1">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="今天发生了什么？"
            className="w-full resize-none border-none outline-none text-lg placeholder-gray-400 min-h-[60px]"
            rows={isExpanded ? 4 : 2}
            maxLength={MAX_CHARS}
          />

          {/* Image Preview */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative rounded-xl overflow-hidden aspect-video">
                  <img src={img} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(idx)}
                    className="absolute top-2 right-2 w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center text-sm transition-colors"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Mood Selector */}
          {isExpanded && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="text-sm text-gray-500 mr-2">心情:</span>
              {MOODS.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`px-3 py-1 rounded-full text-sm transition-all ${
                    selectedMood === mood.value
                      ? mood.color + ' ring-2 ring-offset-1 ring-gray-300'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  {mood.emoji} {mood.label}
                </button>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={images.length >= 4}
                className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors disabled:opacity-50"
                title="添加图片"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
              
              {selectedMoodData && (
                <span className={`px-2 py-1 rounded-full text-xs ${selectedMoodData.color}`}>
                  {selectedMoodData.emoji} {selectedMoodData.label}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className={`text-sm ${remainingChars < 100 ? 'text-red-500' : 'text-gray-400'}`}>
                {remainingChars}
              </span>
              
              <button
                onClick={handleSubmit}
                disabled={(!content.trim() && images.length === 0) || isSubmitting}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-full font-medium transition-colors"
              >
                {isSubmitting ? '发布中...' : '发布'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
