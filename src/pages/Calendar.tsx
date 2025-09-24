import { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');

  // Mock events for demo
  const events = [
    { id: '1', title: 'Team Standup', time: '09:00', duration: 30, type: 'work' },
    { id: '2', title: 'Study Session', time: '14:00', duration: 90, type: 'study' },
    { id: '3', title: 'Workout', time: '18:00', duration: 60, type: 'health' },
  ];

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getEventColor = (type: string) => {
    switch (type) {
      case 'work': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'study': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'health': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Calendar</h1>
            <p className="text-muted-foreground">Schedule and manage your time blocks</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Today
            </Button>
            <Button className="gradient-primary text-primary-foreground">
              <Plus className="w-4 h-4 mr-2" />
              New Event
            </Button>
          </div>
        </div>

        {/* Calendar Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h2 className="text-xl font-semibold">
                {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <Button variant="outline" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex gap-1 bg-muted p-1 rounded-lg">
            <Button
              variant={viewMode === 'day' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('day')}
            >
              Day
            </Button>
            <Button
              variant={viewMode === 'week' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('week')}
            >
              Week
            </Button>
            <Button
              variant={viewMode === 'month' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('month')}
            >
              Month
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Mini Calendar */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Quick Navigate</h3>
            <CalendarComponent
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border-0"
            />
          </Card>

          {/* Main Calendar View */}
          <div className="lg:col-span-3">
            {viewMode === 'week' && (
              <Card className="p-6">
                <div className="space-y-4">
                  {/* Week Header */}
                  <div className="grid grid-cols-8 gap-2 pb-4 border-b">
                    <div className="text-xs text-muted-foreground font-medium">Time</div>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <div key={day} className="text-center">
                        <div className="text-xs text-muted-foreground font-medium">{day}</div>
                        <div className="text-lg font-semibold mt-1">
                          {Math.floor(Math.random() * 28) + 1}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Week Grid */}
                  <div className="space-y-1 max-h-96 overflow-y-auto">
                    {hours.slice(6, 22).map((hour) => (
                      <div key={hour} className="grid grid-cols-8 gap-2 py-2 border-b border-muted/30">
                        <div className="text-xs text-muted-foreground font-mono">
                          {hour.toString().padStart(2, '0')}:00
                        </div>
                        {Array.from({ length: 7 }, (_, dayIndex) => (
                          <div key={dayIndex} className="min-h-12 bg-muted/10 rounded border-2 border-dashed border-transparent hover:border-primary/30 transition-colors cursor-pointer relative">
                            {/* Sample events */}
                            {hour === 9 && dayIndex === 1 && (
                              <div className={`absolute inset-1 rounded p-2 border ${getEventColor('work')}`}>
                                <div className="text-xs font-medium">Team Standup</div>
                                <div className="text-xs opacity-75">30m</div>
                              </div>
                            )}
                            {hour === 14 && dayIndex === 3 && (
                              <div className={`absolute inset-1 rounded p-2 border ${getEventColor('study')}`}>
                                <div className="text-xs font-medium">Study Session</div>
                                <div className="text-xs opacity-75">90m</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {viewMode === 'day' && (
              <Card className="p-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold mb-4">
                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </h3>
                  
                  <div className="space-y-1">
                    {hours.slice(6, 22).map((hour) => (
                      <div key={hour} className="flex items-center gap-4 py-3 border-b border-muted/30">
                        <div className="w-16 text-xs text-muted-foreground font-mono">
                          {hour.toString().padStart(2, '0')}:00
                        </div>
                        <div className="flex-1 min-h-12 bg-muted/10 rounded border-2 border-dashed border-transparent hover:border-primary/30 transition-colors cursor-pointer relative">
                          {events.map((event, index) => 
                            parseInt(event.time.split(':')[0]) === hour && (
                              <div key={event.id} className={`absolute inset-2 rounded p-3 border ${getEventColor(event.type)}`}>
                                <div className="font-medium">{event.title}</div>
                                <div className="text-sm opacity-75 flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {event.duration}m
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {viewMode === 'month' && (
              <Card className="p-6">
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  className="w-full"
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}