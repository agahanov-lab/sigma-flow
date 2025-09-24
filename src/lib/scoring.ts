import { TaskCategory, DayProgress, RingProgress } from '@/types';
import { focusStorage, healthStorage, studyStorage, settingsStorage, metricsStorage } from './storage';

export function computeWorkScore(minutes: number, target: number, interrupts: number): number {
  const raw = Math.min(1, minutes / Math.max(1, target));
  const penalty = Math.max(0, (interrupts - 3) * 0.03);
  return Math.round(100 * Math.max(0, raw - penalty));
}

export function computeStudyScore(minutes: number, target: number): number {
  const raw = Math.min(1, minutes / Math.max(1, target));
  return Math.round(100 * raw);
}

export function computeHealthScore(
  sleepHours: number = 0,
  steps: number = 0,
  waterCups: number = 0,
  sleepTarget: number = 8,
  stepsTarget: number = 8000,
  waterTarget: number = 8
): number {
  const sleepScore = Math.min(1, sleepHours / sleepTarget) * 60;
  const stepScore = Math.min(1, steps / stepsTarget) * 25;
  const waterScore = Math.min(1, waterCups / waterTarget) * 15;
  
  return Math.min(100, Math.round(sleepScore + stepScore + waterScore));
}

export function computeDPS(workScore: number, studyScore: number, healthScore: number): number {
  const settings = settingsStorage.get();
  return Math.round(
    workScore * settings.workWeight +
    studyScore * settings.studyWeight +
    healthScore * settings.healthWeight
  );
}

export function computeMomentum(dpsHistory: number[]): number {
  if (dpsHistory.length === 0) return 0;
  
  // Simple 7-day exponential moving average
  const alpha = 2 / (7 + 1);
  let ema = dpsHistory[0];
  
  for (let i = 1; i < dpsHistory.length; i++) {
    ema = alpha * dpsHistory[i] + (1 - alpha) * ema;
  }
  
  return Math.round(ema);
}

export function calculateDayProgress(date: string): DayProgress {
  const settings = settingsStorage.get();
  
  // Get focus sessions for the date
  const sessions = focusStorage.getByDate(date);
  
  // Calculate minutes by category
  const workMinutes = sessions
    .filter(s => s.category === 'work' && s.end)
    .reduce((sum, s) => sum + (s.actualMin || 0), 0);
    
  const studyMinutes = sessions
    .filter(s => s.category === 'study' && s.end)
    .reduce((sum, s) => sum + (s.actualMin || 0), 0);
    
  const healthMinutes = sessions
    .filter(s => s.category === 'health' && s.end)
    .reduce((sum, s) => sum + (s.actualMin || 0), 0);
  
  // Count interruptions for work sessions
  const workInterruptions = sessions
    .filter(s => s.category === 'work')
    .reduce((sum, s) => sum + s.interruptions, 0);
  
  // Get health data
  const healthLog = healthStorage.getByDate(date);
  
  // Calculate scores
  const workScore = computeWorkScore(workMinutes, settings.workTargetMin, workInterruptions);
  const studyScore = computeStudyScore(studyMinutes, settings.studyTargetMin);
  const healthScore = computeHealthScore(
    healthLog?.sleepHours,
    healthLog?.steps,
    healthLog?.waterCups,
    settings.sleepTargetHours,
    settings.stepsTarget,
    settings.waterTargetCups
  );
  
  const dps = computeDPS(workScore, studyScore, healthScore);
  
  // Get momentum (7-day EMA)
  const recentMetrics = metricsStorage.getAll()
    .filter(m => m.date <= date)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-7)
    .map(m => m.productivityScore);
  
  recentMetrics.push(dps);
  const momentum = computeMomentum(recentMetrics);
  
  return {
    work: {
      category: 'work',
      current: workMinutes,
      target: settings.workTargetMin,
      percentage: Math.min(100, (workMinutes / settings.workTargetMin) * 100),
      score: workScore
    },
    study: {
      category: 'study',
      current: studyMinutes,
      target: settings.studyTargetMin,
      percentage: Math.min(100, (studyMinutes / settings.studyTargetMin) * 100),
      score: studyScore
    },
    health: {
      category: 'health',
      current: healthMinutes,
      target: 60, // Default health activity target
      percentage: Math.min(100, (healthMinutes / 60) * 100),
      score: healthScore
    },
    dps,
    momentum
  };
}

export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
}

export function getRingColor(category: TaskCategory): string {
  switch (category) {
    case 'work':
      return 'hsl(var(--ring-work))';
    case 'study':
      return 'hsl(var(--ring-study))';
    case 'health':
      return 'hsl(var(--ring-health))';
    default:
      return 'hsl(var(--primary))';
  }
}