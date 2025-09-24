import { useState, useEffect } from 'react';
import { Play, Pause, Square, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TaskCategory, FocusSession } from '@/types';
import { focusStorage, generateId, getToday } from '@/lib/storage';

interface FocusTimerProps {
  onSessionComplete?: (session: FocusSession) => void;
}

export function FocusTimer({ onSessionComplete }: FocusTimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [sessionLength, setSessionLength] = useState(25);
  const [category, setCategory] = useState<TaskCategory>('work');
  const [currentSession, setCurrentSession] = useState<FocusSession | null>(null);
  const [interruptions, setInterruptions] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSessionComplete();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const startSession = () => {
    const session: FocusSession = {
      id: generateId(),
      category,
      start: new Date().toISOString(),
      plannedMin: sessionLength,
      interruptions: 0,
    };

    setCurrentSession(session);
    setIsRunning(true);
    setInterruptions(0);
  };

  const pauseSession = () => {
    setIsRunning(false);
  };

  const stopSession = () => {
    if (currentSession) {
      const actualMinutes = sessionLength - Math.ceil(timeLeft / 60);
      const completedSession: FocusSession = {
        ...currentSession,
        end: new Date().toISOString(),
        actualMin: actualMinutes,
        interruptions,
      };

      focusStorage.save(completedSession);
      onSessionComplete?.(completedSession);
    }

    resetTimer();
  };

  const handleSessionComplete = () => {
    if (currentSession) {
      const completedSession: FocusSession = {
        ...currentSession,
        end: new Date().toISOString(),
        actualMin: sessionLength,
        interruptions,
      };

      focusStorage.save(completedSession);
      onSessionComplete?.(completedSession);
    }

    resetTimer();
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(sessionLength * 60);
    setCurrentSession(null);
    setInterruptions(0);
  };

  const addInterruption = () => {
    setInterruptions(prev => prev + 1);
  };

  const progress = ((sessionLength * 60 - timeLeft) / (sessionLength * 60)) * 100;

  return (
    <Card className="ring-glow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Focus Timer</span>
          <div className="flex items-center space-x-2">
            {!currentSession && (
              <>
                <Select
                  value={sessionLength.toString()}
                  onValueChange={(value) => {
                    setSessionLength(Number(value));
                    setTimeLeft(Number(value) * 60);
                  }}
                >
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="25">25m</SelectItem>
                    <SelectItem value="50">50m</SelectItem>
                    <SelectItem value="90">90m</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={category} onValueChange={(value: TaskCategory) => setCategory(value)}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="work">Work</SelectItem>
                    <SelectItem value="study">Study</SelectItem>
                    <SelectItem value="health">Health</SelectItem>
                  </SelectContent>
                </Select>
              </>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Timer Display */}
        <div className="text-center">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="hsl(var(--primary))"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - progress / 100)}`}
                strokeLinecap="round"
                className="transition-smooth"
              />
            </svg>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">{formatTime(timeLeft)}</div>
                <div className="text-xs text-muted-foreground capitalize">{category}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center space-x-2">
          {!currentSession ? (
            <Button onClick={startSession} className="gradient-primary">
              <Play className="w-4 h-4 mr-2" />
              Start
            </Button>
          ) : (
            <>
              <Button
                onClick={isRunning ? pauseSession : () => setIsRunning(true)}
                variant="outline"
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              
              <Button onClick={stopSession} variant="destructive">
                <Square className="w-4 h-4" />
              </Button>
              
              <Button onClick={addInterruption} variant="outline">
                <Plus className="w-4 h-4 mr-1" />
                Interrupt ({interruptions})
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}