import { useState } from 'react';
import { BookOpen, Plus, Clock, Target, TrendingUp, Calendar, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Study() {
  const [subjects, setSubjects] = useState([
    { id: '1', name: 'JavaScript', color: 'yellow', hoursToday: 2.5, hoursTotal: 45, target: 3 },
    { id: '2', name: 'React', color: 'blue', hoursToday: 1.5, hoursTotal: 32, target: 2 },
    { id: '3', name: 'TypeScript', color: 'purple', hoursToday: 0.5, hoursTotal: 18, target: 1 },
    { id: '4', name: 'System Design', color: 'green', hoursToday: 0, hoursTotal: 8, target: 1 },
  ]);

  const [studyLog, setStudyLog] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.id);

  const totalHoursToday = subjects.reduce((sum, subject) => sum + subject.hoursToday, 0);
  const totalTarget = subjects.reduce((sum, subject) => sum + subject.target, 0);
  const progress = (totalHoursToday / totalTarget) * 100;

  const recentSessions = [
    { id: '1', subject: 'JavaScript', topic: 'Async/Await Patterns', duration: 90, date: '2024-01-15', notes: 'Practiced with Promise.all and error handling' },
    { id: '2', subject: 'React', topic: 'Custom Hooks', duration: 60, date: '2024-01-15', notes: 'Built useLocalStorage hook' },
    { id: '3', subject: 'TypeScript', topic: 'Generics', duration: 45, date: '2024-01-14', notes: 'Understanding type constraints' },
  ];

  const getSubjectColor = (color: string) => {
    switch (color) {
      case 'yellow': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'blue': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'purple': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'green': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Study Dashboard</h1>
            <p className="text-muted-foreground">Track your learning progress and study sessions</p>
          </div>
          <Button className="gradient-primary text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            New Study Session
          </Button>
        </div>

        {/* Daily Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalHoursToday.toFixed(1)}h</p>
                <p className="text-sm text-muted-foreground">Today</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{Math.round(progress)}%</p>
                <p className="text-sm text-muted-foreground">Daily Goal</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{subjects.length}</p>
                <p className="text-sm text-muted-foreground">Subjects</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">7</p>
                <p className="text-sm text-muted-foreground">Streak</p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="subjects" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
            <TabsTrigger value="sessions">Study Log</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="subjects" className="space-y-6">
            {/* Subject Progress */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Subject Progress</h3>
              <div className="space-y-4">
                {subjects.map((subject) => (
                  <div key={subject.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className={getSubjectColor(subject.color)}>
                          {subject.name}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {subject.hoursToday}h / {subject.target}h today
                        </span>
                      </div>
                      <span className="text-sm font-medium">
                        {subject.hoursTotal}h total
                      </span>
                    </div>
                    <Progress 
                      value={(subject.hoursToday / subject.target) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Study Session */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Study Session</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Subject</label>
                    <select 
                      value={selectedSubject} 
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      className="w-full p-2 border border-border rounded-md bg-background"
                    >
                      {subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Duration (minutes)</label>
                    <Input type="number" placeholder="30" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Topic</label>
                  <Input placeholder="What are you studying today?" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Notes (optional)</label>
                  <Textarea 
                    placeholder="Key concepts, questions, insights..."
                    value={studyLog}
                    onChange={(e) => setStudyLog(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button className="w-full gradient-primary text-primary-foreground">
                  Start Study Session
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Study Sessions</h3>
              <div className="space-y-4">
                {recentSessions.map((session) => (
                  <div key={session.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{session.subject}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {session.duration} minutes
                          </span>
                        </div>
                        <h4 className="font-medium">{session.topic}</h4>
                        <p className="text-sm text-muted-foreground">{session.notes}</p>
                      </div>
                      <div className="text-right text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(session.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Weekly Trends
                </h3>
                <div className="space-y-4">
                  <div className="text-center py-8 text-muted-foreground">
                    <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Weekly study trends chart would appear here</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Study Streaks</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">Current Streak</p>
                      <p className="text-sm text-muted-foreground">Days in a row</p>
                    </div>
                    <div className="text-2xl font-bold text-primary">7</div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">Longest Streak</p>
                      <p className="text-sm text-muted-foreground">Personal best</p>
                    </div>
                    <div className="text-2xl font-bold">15</div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">This Month</p>
                      <p className="text-sm text-muted-foreground">Study days</p>
                    </div>
                    <div className="text-2xl font-bold">12/15</div>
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