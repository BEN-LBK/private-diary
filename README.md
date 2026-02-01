# Private Diary App

A Twitter/X-style private diary web application built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ✨ Clean, minimalist post input box (Twitter-style compose)
- 📜 Infinite scroll timeline feed
- 🏷️ Mood/emotion tags (happy, sad, excited, calm, etc.)
- 🖼️ Image upload support
- 📅 Calendar quick navigation
- 🎞️ "On This Day Last Year" feature
- 💾 LocalStorage persistence (private, no backend)

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- LocalStorage for data persistence

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Data Structure

Diary entries are stored in localStorage with the following structure:

```typescript
interface DiaryEntry {
  id: string;
  content: string;
  mood: string;
  images: string[];
  createdAt: string;
  updatedAt?: string;
}
```

## License

MIT
