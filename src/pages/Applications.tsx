import { useState, useEffect } from 'react';
import { Plus, Building2, ExternalLink, Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Application } from '@/types';
import { applicationStorage, generateId } from '@/lib/storage';

const statusColumns = [
  { status: 'Prospect', color: 'bg-gray-500', label: 'Prospects' },
  { status: 'Applied', color: 'bg-blue-500', label: 'Applied' },
  { status: 'OA', color: 'bg-purple-500', label: 'Online Assessment' },
  { status: 'Interview', color: 'bg-orange-500', label: 'Interview' },
  { status: 'Offer', color: 'bg-green-500', label: 'Offer' },
  { status: 'Rejected', color: 'bg-red-500', label: 'Rejected' },
] as const;

export default function Applications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = () => {
    setApplications(applicationStorage.getAll());
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const app: Application = {
      id: editingApp?.id || generateId(),
      company: formData.get('company') as string,
      role: formData.get('role') as string,
      link: formData.get('link') as string || undefined,
      status: (formData.get('status') as Application['status']) || 'Prospect',
      nextStep: formData.get('nextStep') as string || undefined,
      dueDate: formData.get('dueDate') as string || undefined,
      notes: formData.get('notes') as string || undefined,
      createdAt: editingApp?.createdAt || new Date().toISOString(),
    };

    applicationStorage.save(app);
    loadApplications();
    setIsDialogOpen(false);
    setEditingApp(null);
  };

  const moveApplication = (appId: string, newStatus: Application['status']) => {
    const app = applications.find(a => a.id === appId);
    if (!app) return;

    const updatedApp = { ...app, status: newStatus };
    applicationStorage.save(updatedApp);
    loadApplications();
  };

  const getApplicationsByStatus = (status: Application['status']) => {
    return applications.filter(app => app.status === status);
  };

  const ApplicationCard = ({ app }: { app: Application }) => (
    <Card className="mb-3 hover:shadow-md transition-smooth cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className="font-medium">{app.company}</h4>
            <p className="text-sm text-muted-foreground">{app.role}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => {
              setEditingApp(app);
              setIsDialogOpen(true);
            }}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        
        {app.nextStep && (
          <p className="text-xs text-muted-foreground mb-2">
            Next: {app.nextStep}
          </p>
        )}
        
        {app.dueDate && (
          <div className="flex items-center text-xs text-warning">
            <Calendar className="w-3 h-3 mr-1" />
            Due: {new Date(app.dueDate).toLocaleDateString()}
          </div>
        )}
        
        {app.link && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 mt-2"
            onClick={(e) => {
              e.stopPropagation();
              window.open(app.link, '_blank');
            }}
          >
            <ExternalLink className="w-3 h-3 mr-1" />
            View
          </Button>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
            Job Applications
          </h1>
          <p className="text-muted-foreground">Track your internship and job application pipeline</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary" onClick={() => setEditingApp(null)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Application
            </Button>
          </DialogTrigger>
          
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingApp ? 'Edit Application' : 'Add New Application'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input 
                    id="company" 
                    name="company" 
                    defaultValue={editingApp?.company}
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Input 
                    id="role" 
                    name="role" 
                    defaultValue={editingApp?.role}
                    required 
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="link">Job Posting URL</Label>
                <Input 
                  id="link" 
                  name="link" 
                  type="url" 
                  defaultValue={editingApp?.link}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select name="status" defaultValue={editingApp?.status || 'Prospect'}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusColumns.map(col => (
                        <SelectItem key={col.status} value={col.status}>
                          {col.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate" 
                    name="dueDate" 
                    type="date" 
                    defaultValue={editingApp?.dueDate}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="nextStep">Next Step</Label>
                <Input 
                  id="nextStep" 
                  name="nextStep" 
                  placeholder="e.g., Complete application, prepare for interview..."
                  defaultValue={editingApp?.nextStep}
                />
              </div>
              
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea 
                  id="notes" 
                  name="notes" 
                  rows={3}
                  placeholder="Any additional notes..."
                  defaultValue={editingApp?.notes}
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="gradient-primary">
                  {editingApp ? 'Update' : 'Add'} Application
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statusColumns.map((column) => {
          const apps = getApplicationsByStatus(column.status as Application['status']);
          
          return (
            <div key={column.status} className="bg-card rounded-lg border">
              <div className="p-4 border-b">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${column.color}`} />
                  <h3 className="font-medium text-sm">{column.label}</h3>
                  <Badge variant="secondary" className="ml-auto">
                    {apps.length}
                  </Badge>
                </div>
              </div>
              
              <div className="p-4 space-y-3 min-h-[400px]">
                {apps.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
                
                {apps.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    No applications
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {applications.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No applications yet</h3>
          <p className="text-muted-foreground mb-4">
            Start tracking your job applications to stay organized and focused.
          </p>
        </div>
      )}
    </div>
  );
}