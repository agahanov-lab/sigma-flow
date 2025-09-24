import { BarChart3, TrendingUp, Target, Clock, Award, Activity } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Insights() {
  // Mock data for charts and insights
  const weeklyData = [
    { day: 'Mon', work: 180, study: 120, health: 90 },
    { day: 'Tue', work: 210, study: 90, health: 60 },
    { day: 'Wed', work: 150, study: 150, health: 120 },
    { day: 'Thu', work: 240, study: 60, health: 90 },
    { day: 'Fri', work: 180, study: 120, health: 75 },
    { day: 'Sat', work: 60, study: 180, health: 150 },
    { day: 'Sun', work: 30, study: 90, health: 180 },
  ];

  const productivityScore = 78;
  const momentum = 85;
  const currentStreak = 12;

  const insights = [
    {
      type: 'positive',
      title: 'Strong Work Consistency',
      description: 'You\'ve maintained 3+ hours of work daily for the past week',
      icon: Target,
    },
    {
      type: 'warning',
      title: 'Health Goal Behind',
      description: 'Consider scheduling more health activities in the morning',
      icon: Activity,
    },
    {
      type: 'tip',
      title: 'Peak Focus Time',
      description: 'Your most productive hours are 9-11 AM and 2-4 PM',
      icon: Clock,
    },
  ];

  const bestFocusHours = [
    { time: '9:00 AM', efficiency: 95, sessions: 8 },
    { time: '10:00 AM', efficiency: 92, sessions: 12 },
    { time: '2:00 PM', efficiency: 88, sessions: 10 },
    { time: '3:00 PM', efficiency: 85, sessions: 9 },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Insights & Analytics</h1>
          <p className="text-muted-foreground">Understand your productivity patterns and trends</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{productivityScore}</p>
                <p className="text-sm text-muted-foreground">Productivity Score</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{momentum}</p>
                <p className="text-sm text-muted-foreground">Momentum</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{currentStreak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">24.5h</p>
                <p className="text-sm text-muted-foreground">This Week</p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="focus">Focus Analysis</TabsTrigger>
            <TabsTrigger value="habits">Habits</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Focus Distribution */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Weekly Focus Distribution</h3>
                <div className="space-y-4">
                  {weeklyData.map((day) => {
                    const total = day.work + day.study + day.health;
                    return (
                      <div key={day.day} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{day.day}</span>
                          <span className="text-muted-foreground">{total}min</span>
                        </div>
                        <div className="flex h-4 rounded-full overflow-hidden bg-muted">
                          <div 
                            className="bg-blue-500" 
                            style={{ width: `${(day.work / total) * 100}%` }}
                          />
                          <div 
                            className="bg-purple-500" 
                            style={{ width: `${(day.study / total) * 100}%` }}
                          />
                          <div 
                            className="bg-green-500" 
                            style={{ width: `${(day.health / total) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <div className="flex justify-center gap-4 text-xs mt-4">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <span>Work</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-purple-500 rounded-full" />
                      <span>Study</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span>Health</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Insights */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">AI Insights</h3>
                <div className="space-y-4">
                  {insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        insight.type === 'positive' ? 'bg-green-100' : 
                        insight.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                      }`}>
                        <insight.icon className={`w-4 h-4 ${
                          insight.type === 'positive' ? 'text-green-600' : 
                          insight.type === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{insight.title}</h4>
                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Ring Progress */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Ring Progress This Week</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-blue-600">85%</div>
                  <div className="text-sm text-muted-foreground">Work Ring</div>
                  <Progress value={85} className="h-2" />
                  <div className="text-xs text-muted-foreground">1050/1260 min weekly target</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-purple-600">72%</div>
                  <div className="text-sm text-muted-foreground">Study Ring</div>
                  <Progress value={72} className="h-2" />
                  <div className="text-xs text-muted-foreground">610/840 min weekly target</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-green-600">68%</div>
                  <div className="text-sm text-muted-foreground">Health Ring</div>
                  <Progress value={68} className="h-2" />
                  <div className="text-xs text-muted-foreground">475/700 min weekly target</div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">30-Day Momentum Trend</h3>
                <div className="text-center py-12 text-muted-foreground">
                  <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Momentum trend chart would appear here</p>
                  <p className="text-sm mt-2">Line chart showing daily productivity scores over time</p>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Productivity Heatmap</h3>
                <div className="text-center py-12 text-muted-foreground">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Productivity heatmap would appear here</p>
                  <p className="text-sm mt-2">Calendar view showing daily scores</p>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="focus" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Best Focus Hours</h3>
                <div className="space-y-3">
                  {bestFocusHours.map((hour) => (
                    <div key={hour.time} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <div className="font-medium">{hour.time}</div>
                        <div className="text-sm text-muted-foreground">{hour.sessions} sessions</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{hour.efficiency}%</div>
                        <div className="text-xs text-muted-foreground">efficiency</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Focus Session Stats</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold">23</div>
                      <div className="text-sm text-muted-foreground">Sessions This Week</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold">28m</div>
                      <div className="text-sm text-muted-foreground">Avg Duration</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold">1.2</div>
                      <div className="text-sm text-muted-foreground">Avg Interruptions</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold">87%</div>
                      <div className="text-sm text-muted-foreground">Completion Rate</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="habits" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Habit Streaks</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Morning Exercise</span>
                    <Badge variant="default">12 days</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Daily Reading</span>
                    <Badge variant="default">8 days</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Meditation</span>
                    <Badge variant="secondary">3 days</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Water Goal</span>
                    <Badge variant="default">15 days</Badge>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Habit Completion Rate</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Morning Exercise</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Daily Reading</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Meditation</span>
                      <span>67%</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Water Goal</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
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