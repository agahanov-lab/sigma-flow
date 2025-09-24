import { 
  Task, 
  FocusSession, 
  HealthLog, 
  StudyLog, 
  Application, 
  MetricSnapshot, 
  UserSettings,
  Block 
} from '@/types';

// Local storage keys
const STORAGE_KEYS = {
  TASKS: 'sigmaflow_tasks',
  BLOCKS: 'sigmaflow_blocks',
  FOCUS_SESSIONS: 'sigmaflow_focus_sessions',
  HEALTH_LOGS: 'sigmaflow_health_logs',
  STUDY_LOGS: 'sigmaflow_study_logs',
  APPLICATIONS: 'sigmaflow_applications',
  METRICS: 'sigmaflow_metrics',
  SETTINGS: 'sigmaflow_settings',
} as const;

// Default settings
export const DEFAULT_SETTINGS: UserSettings = {
  workTargetMin: 180,      // 3 hours
  studyTargetMin: 120,     // 2 hours
  sleepTargetHours: 8,
  stepsTarget: 8000,
  waterTargetCups: 8,
  workWeight: 0.5,
  studyWeight: 0.3,
  healthWeight: 0.2,
  pomodoroLength: 25,
};

// Generic storage functions
function getStorageData<T>(key: string, defaultValue: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
}

function setStorageData<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
  }
}

// Task-specific functions
export function getTasks(): Task[] {
  return getStorageData<Task[]>(STORAGE_KEYS.TASKS, []);
}

export function saveTasks(tasks: Task[]): void {
  setStorageData(STORAGE_KEYS.TASKS, tasks);
}

// Task operations
export const taskStorage = {
  getAll: (): Task[] => getStorageData<Task[]>(STORAGE_KEYS.TASKS, []),
  
  save: (task: Task): void => {
    const tasks = taskStorage.getAll();
    const existingIndex = tasks.findIndex(t => t.id === task.id);
    
    if (existingIndex >= 0) {
      tasks[existingIndex] = task;
    } else {
      tasks.push(task);
    }
    
    setStorageData(STORAGE_KEYS.TASKS, tasks);
  },
  
  delete: (id: string): void => {
    const tasks = taskStorage.getAll().filter(t => t.id !== id);
    setStorageData(STORAGE_KEYS.TASKS, tasks);
  },
  
  getByDate: (date: string): Task[] => {
    return taskStorage.getAll().filter(task => task.date === date);
  },
  
  getById: (id: string): Task | undefined => {
    return taskStorage.getAll().find(task => task.id === id);
  }
};

// Block operations
export const blockStorage = {
  getAll: (): Block[] => getStorageData<Block[]>(STORAGE_KEYS.BLOCKS, []),
  
  save: (block: Block): void => {
    const blocks = blockStorage.getAll();
    const existingIndex = blocks.findIndex(b => b.id === block.id);
    
    if (existingIndex >= 0) {
      blocks[existingIndex] = block;
    } else {
      blocks.push(block);
    }
    
    setStorageData(STORAGE_KEYS.BLOCKS, blocks);
  },
  
  delete: (id: string): void => {
    const blocks = blockStorage.getAll().filter(b => b.id !== id);
    setStorageData(STORAGE_KEYS.BLOCKS, blocks);
  }
};

// Focus session operations
export const focusStorage = {
  getAll: (): FocusSession[] => getStorageData<FocusSession[]>(STORAGE_KEYS.FOCUS_SESSIONS, []),
  
  save: (session: FocusSession): void => {
    const sessions = focusStorage.getAll();
    const existingIndex = sessions.findIndex(s => s.id === session.id);
    
    if (existingIndex >= 0) {
      sessions[existingIndex] = session;
    } else {
      sessions.push(session);
    }
    
    setStorageData(STORAGE_KEYS.FOCUS_SESSIONS, sessions);
  },
  
  getByDate: (date: string): FocusSession[] => {
    return focusStorage.getAll().filter(session => 
      session.start.startsWith(date)
    );
  }
};

// Health log operations
export const healthStorage = {
  getAll: (): HealthLog[] => getStorageData<HealthLog[]>(STORAGE_KEYS.HEALTH_LOGS, []),
  
  save: (log: HealthLog): void => {
    const logs = healthStorage.getAll();
    const existingIndex = logs.findIndex(l => l.date === log.date);
    
    if (existingIndex >= 0) {
      logs[existingIndex] = { ...logs[existingIndex], ...log };
    } else {
      logs.push(log);
    }
    
    setStorageData(STORAGE_KEYS.HEALTH_LOGS, logs);
  },
  
  getByDate: (date: string): HealthLog | undefined => {
    return healthStorage.getAll().find(log => log.date === date);
  }
};

// Study log operations
export const studyStorage = {
  getAll: (): StudyLog[] => getStorageData<StudyLog[]>(STORAGE_KEYS.STUDY_LOGS, []),
  
  save: (log: StudyLog): void => {
    const logs = studyStorage.getAll();
    logs.push(log);
    setStorageData(STORAGE_KEYS.STUDY_LOGS, logs);
  },
  
  getByDate: (date: string): StudyLog[] => {
    return studyStorage.getAll().filter(log => log.date === date);
  }
};

// Application operations
export const applicationStorage = {
  getAll: (): Application[] => getStorageData<Application[]>(STORAGE_KEYS.APPLICATIONS, []),
  
  save: (app: Application): void => {
    const apps = applicationStorage.getAll();
    const existingIndex = apps.findIndex(a => a.id === app.id);
    
    if (existingIndex >= 0) {
      apps[existingIndex] = app;
    } else {
      apps.push(app);
    }
    
    setStorageData(STORAGE_KEYS.APPLICATIONS, apps);
  },
  
  delete: (id: string): void => {
    const apps = applicationStorage.getAll().filter(a => a.id !== id);
    setStorageData(STORAGE_KEYS.APPLICATIONS, apps);
  }
};

// Settings operations
export const settingsStorage = {
  get: (): UserSettings => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Error reading settings:', error);
      return DEFAULT_SETTINGS;
    }
  },
  
  save: (settings: Partial<UserSettings>): void => {
    const current = settingsStorage.get();
    const updated = { ...current, ...settings };
    
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }
};

// Metrics operations
export const metricsStorage = {
  getAll: (): MetricSnapshot[] => getStorageData<MetricSnapshot[]>(STORAGE_KEYS.METRICS, []),
  
  save: (snapshot: MetricSnapshot): void => {
    const snapshots = metricsStorage.getAll();
    const existingIndex = snapshots.findIndex(s => s.date === snapshot.date);
    
    if (existingIndex >= 0) {
      snapshots[existingIndex] = snapshot;
    } else {
      snapshots.push(snapshot);
    }
    
    setStorageData(STORAGE_KEYS.METRICS, snapshots);
  }
};

// Utility function to generate IDs
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Utility function to get today's date
export function getToday(): string {
  return new Date().toISOString().split('T')[0];
}