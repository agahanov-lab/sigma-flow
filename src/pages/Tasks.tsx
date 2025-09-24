import { useState } from 'react';
import { Plus, Search, Filter, CheckCircle2, Circle, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Task, TaskStatus } from '@/types';
import { getTasks, saveTasks } from '@/lib/storage';

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(getTasks());
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  const toggleTaskStatus = (taskId: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId
        ? { ...task, status: (task.status === 'done' ? 'todo' : 'done') as TaskStatus }
        : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'text-red-500';
      case 2: return 'text-yellow-500';
      case 3: return 'text-green-500';
      default: return 'text-muted-foreground';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'work': return 'bg-blue-100 text-blue-700';
      case 'study': return 'bg-purple-100 text-purple-700';
      case 'health': return 'bg-green-100 text-green-700';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
            <p className="text-muted-foreground">Manage and organize your daily tasks</p>
          </div>
          <Button className="gradient-primary text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Task Lists */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Tasks</TabsTrigger>
            <TabsTrigger value="todo">To Do</TabsTrigger>
            <TabsTrigger value="doing">In Progress</TabsTrigger>
            <TabsTrigger value="done">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="grid gap-4">
              {filteredTasks.map((task) => (
                <div key={task.id} className="bg-card rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <button
                        onClick={() => toggleTaskStatus(task.id)}
                        className="mt-1"
                      >
                        {task.status === 'done' ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground hover:text-primary" />
                        )}
                      </button>
                      
                      <div className="flex-1 space-y-2">
                        <h3 className={`font-medium ${task.status === 'done' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {task.title}
                        </h3>
                        {task.notes && (
                          <p className="text-sm text-muted-foreground">{task.notes}</p>
                        )}
                        
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary" className={getCategoryColor(task.category)}>
                            {task.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {task.durationEstMin}m
                          </Badge>
                          <div className={`flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
                            <AlertTriangle className="w-3 h-3" />
                            <span className="text-xs">Priority {task.priority}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {new Date(task.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Other tab contents would be similar filtered views */}
          <TabsContent value="todo">
            <div className="grid gap-4">
              {filteredTasks.filter(t => t.status === 'todo').map((task) => (
                <div key={task.id} className="bg-card rounded-xl p-6 border shadow-sm">
                  <h3 className="font-medium">{task.title}</h3>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="doing">
            <div className="grid gap-4">
              {filteredTasks.filter(t => t.status === 'doing').map((task) => (
                <div key={task.id} className="bg-card rounded-xl p-6 border shadow-sm">
                  <h3 className="font-medium">{task.title}</h3>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="done">
            <div className="grid gap-4">
              {filteredTasks.filter(t => t.status === 'done').map((task) => (
                <div key={task.id} className="bg-card rounded-xl p-6 border shadow-sm">
                  <h3 className="font-medium line-through text-muted-foreground">{task.title}</h3>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
