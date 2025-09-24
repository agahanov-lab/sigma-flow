import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Clock, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Task, TaskStatus } from '@/types';
import { taskStorage, getToday } from '@/lib/storage';
import { getRingColor, formatMinutes } from '@/lib/scoring';

interface TopThreeProps {
  onTaskUpdate?: () => void;
}

export function TopThree({ onTaskUpdate }: TopThreeProps) {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const todayTasks = taskStorage.getByDate(getToday());
    // Get top 3 tasks by priority, then by creation time
    const topTasks = todayTasks
      .sort((a, b) => {
        if (a.priority !== b.priority) return a.priority - b.priority;
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      })
      .slice(0, 3);
    
    setTasks(topTasks);
  };

  const toggleTaskStatus = (taskId: string) => {
    const task = taskStorage.getById(taskId);
    if (!task) return;

    const newStatus: TaskStatus = task.status === 'done' ? 'todo' : 'done';
    const updatedTask = { ...task, status: newStatus };
    
    taskStorage.save(updatedTask);
    loadTasks();
    onTaskUpdate?.();
  };

  const getCategoryColor = (category: string) => {
    return getRingColor(category as any);
  };

  if (tasks.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top 3 Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            No tasks for today. Use the quick add above to create some!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="ring-glow">
      <CardHeader>
        <CardTitle>Top 3 Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {tasks.map((task, index) => (
          <div
            key={task.id}
            className={`p-4 rounded-lg border transition-smooth ${
              task.status === 'done' 
                ? 'bg-muted/50 border-success/20' 
                : 'bg-card hover:bg-accent/5'
            }`}
          >
            <div className="flex items-start space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="mt-0.5 h-6 w-6 p-0"
                onClick={() => toggleTaskStatus(task.id)}
              >
                {task.status === 'done' ? (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground" />
                )}
              </Button>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={`font-medium ${task.status === 'done' ? 'line-through text-muted-foreground' : ''}`}>
                      {task.title}
                    </h4>
                    {task.notes && (
                      <p className="text-sm text-muted-foreground mt-1">{task.notes}</p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Badge 
                      variant="outline" 
                      className="text-xs"
                      style={{ 
                        borderColor: getCategoryColor(task.category),
                        color: getCategoryColor(task.category)
                      }}
                    >
                      {task.category}
                    </Badge>
                    
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatMinutes(task.durationEstMin)}
                    </div>
                    
                    <div className="flex items-center text-xs">
                      <span className="text-muted-foreground mr-1">#</span>
                      <span className={`font-medium ${
                        task.priority === 1 ? 'text-destructive' :
                        task.priority === 2 ? 'text-warning' :
                        'text-success'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
                
                {task.tags.length > 0 && (
                  <div className="flex items-center mt-2 space-x-1">
                    <Tag className="w-3 h-3 text-muted-foreground" />
                    {task.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {tasks.length < 3 && (
          <div className="text-center py-4 border-2 border-dashed border-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              Add {3 - tasks.length} more task{3 - tasks.length !== 1 ? 's' : ''} to complete your Top 3
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}