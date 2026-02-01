export interface DiaryEntry {
  id: string;
  content: string;
  mood: string;
  images: string[];
  createdAt: string;
  updatedAt?: string;
}

export type Mood = 'happy' | 'sad' | 'excited' | 'calm' | 'angry' | 'anxious' | 'grateful' | 'tired' | 'loved' | 'neutral';

export interface MoodOption {
  value: Mood;
  label: string;
  emoji: string;
  color: string;
}

export const MOODS: MoodOption[] = [
  { value: 'happy', label: '开心', emoji: '😊', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'grateful', label: '感恩', emoji: '🙏', color: 'bg-pink-100 text-pink-800' },
  { value: 'excited', label: '兴奋', emoji: '🤩', color: 'bg-orange-100 text-orange-800' },
  { value: 'loved', label: '被爱', emoji: '❤️', color: 'bg-red-100 text-red-800' },
  { value: 'calm', label: '平静', emoji: '😌', color: 'bg-blue-100 text-blue-800' },
  { value: 'neutral', label: '一般', emoji: '😐', color: 'bg-gray-100 text-gray-800' },
  { value: 'tired', label: '疲惫', emoji: '😴', color: 'bg-purple-100 text-purple-800' },
  { value: 'anxious', label: '焦虑', emoji: '😰', color: 'bg-indigo-100 text-indigo-800' },
  { value: 'sad', label: '难过', emoji: '😢', color: 'bg-slate-100 text-slate-800' },
  { value: 'angry', label: '生气', emoji: '😠', color: 'bg-rose-100 text-rose-800' },
];
