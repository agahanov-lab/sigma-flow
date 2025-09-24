// SigmaFlow Core Types

export type TaskCategory = 'work' | 'study' | 'health';
export type TaskPriority = 1 | 2 | 3;
export type TaskStatus = 'todo' | 'doing' | 'done';
export type EnergyLevel = 'low' | 'med' | 'high';

export interface Task {
  id: string;
  title: string;
  notes?: string;
  date: string; // YYYY-MM-DD format
  dueAt?: string;
  durationEstMin: number;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  tags: string[];
  energy?: EnergyLevel;
  createdAt: string;
}

export interface Block {
  id: string;
  taskId?: string;
  start: string; // ISO datetime string
  end: string;   // ISO datetime string
}

export interface FocusSession {
  id: string;
  taskId?: string;
  category: TaskCategory;
  start: string;
  end?: string;
  plannedMin: number;
  actualMin?: number;
  interruptions: number;
  notes?: string;
}

export interface HealthLog {
  id: string;
  date: string; // YYYY-MM-DD
  sleepHours?: number;
  steps?: number;
  waterCups?: number;
  meals?: Array<{
    time: string;
    type: string;
    quality: 1 | 2 | 3 | 4 | 5;
  }>;
}

export interface StudyLog {
  id: string;
  date: string;
  subject: string;
  minutes: number;
  notes?: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  link?: string;
  status: 'Prospect' | 'Applied' | 'OA' | 'Interview' | 'Offer' | 'Rejected';
  nextStep?: string;
  dueDate?: string;
  notes?: string;
  createdAt: string;
}

export interface MetricSnapshot {
  id: string;
  date: string;
  productivityScore: number;
  workScore: number;
  studyScore: number;
  healthScore: number;
  momentumScore: number;
}

export interface UserSettings {
  workTargetMin: number;
  studyTargetMin: number;
  sleepTargetHours: number;
  stepsTarget: number;
  waterTargetCups: number;
  workWeight: number;
  studyWeight: number;
  healthWeight: number;
  pomodoroLength: number;
}

// Progress tracking for the three rings
export interface RingProgress {
  category: TaskCategory;
  current: number;
  target: number;
  percentage: number;
  score: number;
}

export interface DayProgress {
  work: RingProgress;
  study: RingProgress;
  health: RingProgress;
  dps: number; // Daily Productivity Score
  momentum: number;
}