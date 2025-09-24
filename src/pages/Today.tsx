import { useState, useEffect } from 'react';
import { ThreeRings } from '@/components/ThreeRings';
import { FocusTimer } from '@/components/FocusTimer';
import { QuickAdd } from '@/components/QuickAdd';
import { TopThree } from '@/components/TopThree';
import { DayProgress } from '@/types';
import { calculateDayProgress } from '@/lib/scoring';
import { getToday, metricsStorage, taskStorage, generateId } from '@/lib/storage';
import heroImage from '@/assets/hero-productivity.jpg';

export default function Today() {
  const [progress, setProgress] = useState<DayProgress | null>(null);
  const today = getToday();

  const addSampleData = () => {
    // Add some sample tasks to showcase the system
    const sampleTasks = [
      {
        id: generateId(),
        title: 'Complete project proposal',
        notes: 'Focus on the technical architecture section',
        date: today,
        durationEstMin: 60,
        category: 'work' as const,
        priority: 1 as const,
        status: 'todo' as const,
        tags: ['urgent', 'project'],
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: 'Review system design patterns',
        notes: 'Go through the singleton and factory patterns',
        date: today,
        durationEstMin: 45,
        category: 'study' as const,
        priority: 2 as const,
        status: 'todo' as const,
        tags: ['learning', 'design'],
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: 'Morning workout session',
        notes: '30 minutes cardio + stretching',
        date: today,
        durationEstMin: 30,
        category: 'health' as const,
        priority: 3 as const,
        status: 'done' as const,
        tags: ['fitness'],
        createdAt: new Date().toISOString(),
      }
    ];

    sampleTasks.forEach(task => taskStorage.save(task));
    refreshProgress();
  };

  const refreshProgress = () => {
    const dayProgress = calculateDayProgress(today);
    setProgress(dayProgress);
    
    // Save metrics snapshot
    metricsStorage.save({
      id: `${today}-${Date.now()}`,
      date: today,
      productivityScore: dayProgress.dps,
      workScore: dayProgress.work.score,
      studyScore: dayProgress.study.score,
      healthScore: dayProgress.health.score,
      momentumScore: dayProgress.momentum,
    });
  };

  useEffect(() => {
    refreshProgress();
    
    // Add sample data if no tasks exist
    const existingTasks = taskStorage.getByDate(today);
    if (existingTasks.length === 0) {
      addSampleData();
    }
  }, [today]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative h-64 bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold mb-2">SigmaFlow</h1>
          <p className="text-xl opacity-90">Your Personal Productivity OS</p>
          <p className="text-sm opacity-75 mt-2">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Tasks & Quick Add */}
          <div className="lg:col-span-2 space-y-6">
            <QuickAdd onTaskAdded={refreshProgress} />
            <TopThree onTaskUpdate={refreshProgress} />
            
            {/* Quick Start Tips */}
            <div className="bg-card/50 rounded-xl p-6 border border-primary/20">
              <h3 className="text-lg font-semibold mb-3 text-primary">Quick Start Tips</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• <strong>Quick Add:</strong> Try "/apply Google 30m @work #1 +urgent"</p>
                <p>• <strong>Focus Timer:</strong> Start a 25-minute Pomodoro session</p>
                <p>• <strong>Three Rings:</strong> Track Work, Study, and Health progress</p>
                <p>• <strong>Applications:</strong> Navigate to manage your job pipeline</p>
              </div>
            </div>
          </div>

          {/* Right Column - Progress & Timer */}
          <div className="space-y-6">
            {progress && <ThreeRings progress={progress} />}
            <FocusTimer onSessionComplete={refreshProgress} />
          </div>
        </div>
      </div>
    </div>
  );
}