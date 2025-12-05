export interface Book {
  title: string;
  author: string;
  summary: string;
  matchReason: string;
  difficultyRating: number; // 1-10
}

export interface UserPreferences {
  favorites: string;
  genres: string[];
  readingSpeed: string;
  mood: string;
}

export type HouseTheme = 'default' | 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff';

export interface ReadingSettings {
  isDarkMode: boolean;
  fontSize: 'text-sm' | 'text-base' | 'text-lg' | 'text-xl';
  fontFamily: 'font-serif' | 'font-sans' | 'font-mono' | 'font-display';
}

export interface LibraryLocation {
  name: string;
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  placeId?: string;
}

export const AVAILABLE_GENRES = [
  "Fantasy", "Fictional", "Romance", "Horror", "Thriller", "Educational", "Kids"
];

export const READING_SPEEDS = [
  "Leisurely (I savor every word)",
  "Moderate (Steady pace)",
  "Fast (I devour books)",
  "Speed Reader (Knowledge is power)"
];

export const MOOD_OPTIONS = [
  "Mischievous (I solemnly swear...)",
  "Brave (Gryffindor spirit)",
  "Ambitious (Greatness awaits)",
  "Curious (Wit beyond measure)",
  "Loyal (Unafraid of toil)",
  "Melancholic (The Grey Lady's company)",
  "Cheerful (Butterbeer vibes)",
  "Dark (Forbidden Forest)",
  "Adventurous (Dragon chasing)",
  "Relaxed (Common Room fire)",
  "Studious (O.W.L.s preparation)"
];