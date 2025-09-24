import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Task, TaskCategory, TaskPriority } from '@/types';
import { taskStorage, generateId, getToday } from '@/lib/storage';

interface QuickAddProps {
  onTaskAdded?: (task: Task) => void;
}

export function QuickAdd({ onTaskAdded }: QuickAddProps) {
  const [input, setInput] = useState('');

  const parseTaskInput = (input: string): Partial<Task> => {
    let text = input.trim();
    const parsed: Partial<Task> = {
      title: text,
      category: 'work',
      priority: 2,
      durationEstMin: 25,
      tags: [],
    };

    // Parse duration (e.g., "30m" or "1h")
    const durationMatch = text.match(/(\d+)([mh])\b/);
    if (durationMatch) {
      const value = parseInt(durationMatch[1]);
      const unit = durationMatch[2];
      parsed.durationEstMin = unit === 'h' ? value * 60 : value;
      text = text.replace(durationMatch[0], '').trim();
    }

    // Parse category (e.g., "@work", "@study", "@health")
    const categoryMatch = text.match(/@(work|study|health)\b/);
    if (categoryMatch) {
      parsed.category = categoryMatch[1] as TaskCategory;
      text = text.replace(categoryMatch[0], '').trim();
    }

    // Parse priority (e.g., "#1", "#2", "#3")
    const priorityMatch = text.match(/#([123])\b/);
    if (priorityMatch) {
      parsed.priority = parseInt(priorityMatch[1]) as TaskPriority;
      text = text.replace(priorityMatch[0], '').trim();
    }

    // Parse tags (e.g., "+urgent", "+meeting")
    const tagMatches = text.match(/\+(\w+)/g);
    if (tagMatches) {
      parsed.tags = tagMatches.map(tag => tag.substring(1));
      text = text.replace(/\+\w+/g, '').trim();
    }

    // Clean up title
    parsed.title = text.replace(/\s+/g, ' ').trim();

    return parsed;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    const parsed = parseTaskInput(input);
    
    const task: Task = {
      id: generateId(),
      title: parsed.title || 'New Task',
      notes: '',
      date: getToday(),
      durationEstMin: parsed.durationEstMin || 25,
      category: parsed.category || 'work',
      priority: parsed.priority || 2,
      status: 'todo',
      tags: parsed.tags || [],
      createdAt: new Date().toISOString(),
      ...parsed,
    };

    taskStorage.save(task);
    onTaskAdded?.(task);
    setInput('');
  };

  return (
    <div className="bg-card rounded-xl p-4 border">
      <form onSubmit={handleSubmit} className="flex space-x-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Quick add task... (e.g., 'Call John 30m @work #1 +urgent')"
          className="flex-1"
        />
        <Button type="submit" size="icon" className="gradient-primary">
          <Plus className="w-4 h-4" />
        </Button>
      </form>
      
      <div className="mt-2 text-xs text-muted-foreground">
        <span className="font-medium">Format:</span> title [duration] [@category] [#priority] [+tags]
        <br />
        <span className="text-work">@work</span>, <span className="text-study">@study</span>, <span className="text-health">@health</span> • 
        30m, 1h • #1, #2, #3 • +urgent, +meeting
      </div>
    </div>
  );
}