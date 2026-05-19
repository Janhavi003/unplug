export type User = {
  id: string;
  email: string;
  name: string | null;
  createdAt: Date;
};

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export type CheckIn = {
  id: string;
  userId: string;
  mood: MoodLevel;
  screenTimeMinutes: number;
  note: string | null;
  createdAt: Date;
};