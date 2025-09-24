import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Plus, Target, Clock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Focus() {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState<'pomodoro' | 'short' | 'long'>('pomodoro');
  const [interruptions, setInterruptions] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(0);

  const sessionDurations = {
    pomodoro: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  };

  const sessionLabels = {
    pomodoro: '25m Focus',
    short: '5m Break',
    long: '15m Break',
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setCompletedSessions(prev => prev + 1);
      // Auto-switch to break after pomodoro
      if (sessionType === 'pomodoro') {
        const nextSession = completedSessions % 4 === 3 ? 'long' : 'short';
        setSessionType(nextSession);
        setTimeLeft(sessionDurations[nextSession]);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, sessionType, completedSessions]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(sessionDurations[sessionType]);
  };

  const selectSession = (type: 'pomodoro' | 'short' | 'long') => {
    setSessionType(type);
    setTimeLeft(sessionDurations[type]);
    setIsActive(false);
  };

  const addInterruption = () => {
    setInterruptions(prev => prev + 1);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((sessionDurations[sessionType] - timeLeft) / sessionDurations[sessionType]) * 100;

  // Mock focus sessions data
  const todaysSessions = [
    { time: '09:00', duration: 25, task: 'Project Planning', interruptions: 1 },
    { time: '10:30', duration: 25, task: 'Code Review', interruptions: 0 },
    { time: '14:00', duration: 25, task: 'Deep Work', interruptions: 2 },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Focus Sessions</h1>
          <p className="text-muted-foreground">Stay focused with the Pomodoro Technique</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Timer */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8 text-center">
              <div className="space-y-6">
                {/* Session Type Selector */}
                <div className="flex justify-center gap-2">
                  <Button
                    variant={sessionType === 'pomodoro' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => selectSession('pomodoro')}
                  >
                    25m Focus
                  </Button>
                  <Button
                    variant={sessionType === 'short' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => selectSession('short')}
                  >
                    5m Break
                  </Button>
                  <Button
                    variant={sessionType === 'long' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => selectSession('long')}
                  >
                    15m Break
                  </Button>
                </div>

                {/* Current Session Label */}
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {sessionLabels[sessionType]}
                  </Badge>
                  <h2 className="text-6xl font-mono font-bold text-primary">
                    {formatTime(timeLeft)}
                  </h2>
                </div>

                {/* Progress Bar */}
                <div className="w-full max-w-md mx-auto">
                  <Progress value={progress} className="h-3" />
                </div>

                {/* Timer Controls */}
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={toggleTimer}
                    size="lg"
                    className="gradient-primary text-primary-foreground"
                  >
                    {isActive ? (
                      <>
                        <Pause className="w-5 h-5 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button onClick={resetTimer} variant="outline" size="lg">
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Reset
                  </Button>
                </div>

                {/* Interruption Counter */}
                <div className="flex justify-center items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-destructive">{interruptions}</p>
                    <p className="text-sm text-muted-foreground">Interruptions</p>
                  </div>
                  <Button onClick={addInterruption} variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>
              </div>
            </Card>

            {/* Session History */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Today's Sessions</h3>
              <div className="space-y-3">
                {todaysSessions.map((session, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Target className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{session.task}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {session.time} • {session.duration}m
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={session.interruptions === 0 ? 'default' : 'destructive'}>
                        {session.interruptions === 0 ? 'Perfect' : `${session.interruptions} interruptions`}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Session Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Today's Progress</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{completedSessions + todaysSessions.length}</div>
                  <div className="text-sm text-muted-foreground">Sessions Completed</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-xl font-semibold">75</div>
                    <div className="text-xs text-muted-foreground">Minutes Focused</div>
                  </div>
                  <div>
                    <div className="text-xl font-semibold">3</div>
                    <div className="text-xs text-muted-foreground">Interruptions</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Start</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Target className="w-4 h-4 mr-2" />
                  Deep Work (90m)
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Zap className="w-4 h-4 mr-2" />
                  Quick Task (15m)
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="w-4 h-4 mr-2" />
                  Custom Timer
                </Button>
              </div>
            </Card>

            {/* Focus Tips */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Focus Tips</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="font-medium mb-1">Turn off notifications</p>
                  <p className="text-muted-foreground">Silence your phone and close distracting apps</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="font-medium mb-1">Use the 2-minute rule</p>
                  <p className="text-muted-foreground">If it takes less than 2 minutes, do it now</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}