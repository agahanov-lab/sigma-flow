import { useState } from 'react';
import { Heart, Activity, Droplets, Moon, Plus, TrendingUp, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Health() {
  const [healthData, setHealthData] = useState({
    sleep: 7.5,
    steps: 8450,
    water: 6,
    workouts: 1,
  });

  const targets = {
    sleep: 8,
    steps: 10000,
    water: 8,
    workouts: 1,
  };

  const habits = [
    { id: '1', name: 'Morning Walk', completed: true, streak: 5 },
    { id: '2', name: 'Meditation', completed: false, streak: 3 },
    { id: '3', name: 'Vitamins', completed: true, streak: 12 },
    { id: '4', name: 'Stretching', completed: false, streak: 0 },
  ];

  const recentWorkouts = [
    { id: '1', type: 'Running', duration: 30, calories: 250, date: '2024-01-15' },
    { id: '2', type: 'Strength Training', duration: 45, calories: 180, date: '2024-01-14' },
    { id: '3', type: 'Yoga', duration: 60, calories: 120, date: '2024-01-13' },
  ];

  const getProgressColor = (current: number, target: number) => {
    const percentage = (current / target) * 100;
    if (percentage >= 100) return 'text-green-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Health Dashboard</h1>
            <p className="text-muted-foreground">Track your wellness journey</p>
          </div>
          <Button className="gradient-primary text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Log Activity
          </Button>
        </div>

        {/* Daily Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Moon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{healthData.sleep}h</p>
                  <p className="text-sm text-muted-foreground">Sleep</p>
                </div>
              </div>
            </div>
            <Progress value={(healthData.sleep / targets.sleep) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Target: {targets.sleep}h</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{healthData.steps.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Steps</p>
                </div>
              </div>
            </div>
            <Progress value={(healthData.steps / targets.steps) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Target: {targets.steps.toLocaleString()}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{healthData.water}</p>
                  <p className="text-sm text-muted-foreground">Glasses</p>
                </div>
              </div>
            </div>
            <Progress value={(healthData.water / targets.water) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Target: {targets.water} glasses</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{healthData.workouts}</p>
                  <p className="text-sm text-muted-foreground">Workouts</p>
                </div>
              </div>
            </div>
            <Progress value={(healthData.workouts / targets.workouts) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Target: {targets.workouts} workout</p>
          </Card>
        </div>

        <Tabs defaultValue="today" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="habits">Habits</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quick Log */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Log</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Sleep Hours</label>
                      <Input 
                        type="number" 
                        value={healthData.sleep} 
                        onChange={(e) => setHealthData({...healthData, sleep: parseFloat(e.target.value)})}
                        step="0.5"
                        min="0"
                        max="12"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Water (glasses)</label>
                      <Input 
                        type="number" 
                        value={healthData.water} 
                        onChange={(e) => setHealthData({...healthData, water: parseInt(e.target.value)})}
                        min="0"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Steps</label>
                    <Input 
                      type="number" 
                      value={healthData.steps} 
                      onChange={(e) => setHealthData({...healthData, steps: parseInt(e.target.value)})}
                      min="0"
                    />
                  </div>
                  <Button className="w-full gradient-primary text-primary-foreground">
                    Save Today's Data
                  </Button>
                </div>
              </Card>

              {/* Health Score */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Health Score</h3>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">85</div>
                    <div className="text-sm text-muted-foreground">Today's Score</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sleep Quality</span>
                      <div className="flex items-center gap-2">
                        <Progress value={94} className="w-16 h-2" />
                        <span className="text-sm font-medium">94%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Activity Level</span>
                      <div className="flex items-center gap-2">
                        <Progress value={85} className="w-16 h-2" />
                        <span className="text-sm font-medium">85%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Hydration</span>
                      <div className="flex items-center gap-2">
                        <Progress value={75} className="w-16 h-2" />
                        <span className="text-sm font-medium">75%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="habits" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Daily Habits</h3>
              <div className="space-y-3">
                {habits.map((habit) => (
                  <div key={habit.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        checked={habit.completed}
                        className="w-5 h-5 rounded border border-border"
                        onChange={() => {}}
                      />
                      <span className={`font-medium ${habit.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {habit.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={habit.streak > 0 ? 'default' : 'secondary'}>
                        {habit.streak} day streak
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="workouts" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Workouts</h3>
              <div className="space-y-4">
                {recentWorkouts.map((workout) => (
                  <div key={workout.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-medium">{workout.type}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{workout.duration} minutes</span>
                          <span>{workout.calories} calories</span>
                          <span>{new Date(workout.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">{workout.calories} cal</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Weekly Trends
                </h3>
                <div className="text-center py-8 text-muted-foreground">
                  <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Health trends chart would appear here</p>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Goals Progress
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Sleep Goal</span>
                    <div className="text-right">
                      <div className="text-sm font-medium">5/7 days</div>
                      <Progress value={71} className="w-16 h-2 mt-1" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Step Goal</span>
                    <div className="text-right">
                      <div className="text-sm font-medium">6/7 days</div>
                      <Progress value={86} className="w-16 h-2 mt-1" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Water Goal</span>
                    <div className="text-right">
                      <div className="text-sm font-medium">4/7 days</div>
                      <Progress value={57} className="w-16 h-2 mt-1" />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}