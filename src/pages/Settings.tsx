import { useState } from 'react';
import { Settings as SettingsIcon, User, Target, Bell, Palette, Download, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

export default function Settings() {
  const [settings, setSettings] = useState({
    // Profile
    name: 'John Doe',
    email: 'john@example.com',
    timezone: 'America/New_York',
    
    // Targets
    workTarget: 180,
    studyTarget: 120,
    healthTarget: 90,
    
    // Notifications
    dailyReminder: true,
    focusBreaks: true,
    weeklyReport: true,
    
    // Pomodoro
    focusDuration: 25,
    shortBreak: 5,
    longBreak: 15,
    
    // Theme
    theme: 'light',
    accentColor: 'purple',
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const exportData = () => {
    // Mock export functionality
    const data = JSON.stringify(settings, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sigmaflow-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Customize your SigmaFlow experience</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="targets">Targets</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Profile Information</h3>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name"
                      value={settings.name}
                      onChange={(e) => handleSettingChange('name', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email"
                      type="email"
                      value={settings.email}
                      onChange={(e) => handleSettingChange('email', e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="timezone">Timezone</Label>
                  <select 
                    id="timezone"
                    value={settings.timezone}
                    onChange={(e) => handleSettingChange('timezone', e.target.value)}
                    className="w-full p-2 border border-border rounded-md bg-background"
                  >
                    <option value="America/New_York">Eastern Time</option>
                    <option value="America/Chicago">Central Time</option>
                    <option value="America/Denver">Mountain Time</option>
                    <option value="America/Los_Angeles">Pacific Time</option>
                    <option value="Europe/London">London</option>
                    <option value="Europe/Paris">Paris</option>
                    <option value="Asia/Tokyo">Tokyo</option>
                  </select>
                </div>

                <Button className="gradient-primary text-primary-foreground">
                  Save Profile
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="targets" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Daily Targets</h3>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="workTarget">Work Target (minutes)</Label>
                    <Input 
                      id="workTarget"
                      type="number"
                      value={settings.workTarget}
                      onChange={(e) => handleSettingChange('workTarget', parseInt(e.target.value))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Currently: {Math.floor(settings.workTarget / 60)}h {settings.workTarget % 60}m
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="studyTarget">Study Target (minutes)</Label>
                    <Input 
                      id="studyTarget"
                      type="number"
                      value={settings.studyTarget}
                      onChange={(e) => handleSettingChange('studyTarget', parseInt(e.target.value))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Currently: {Math.floor(settings.studyTarget / 60)}h {settings.studyTarget % 60}m
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="healthTarget">Health Target (minutes)</Label>
                    <Input 
                      id="healthTarget"
                      type="number"
                      value={settings.healthTarget}
                      onChange={(e) => handleSettingChange('healthTarget', parseInt(e.target.value))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Currently: {Math.floor(settings.healthTarget / 60)}h {settings.healthTarget % 60}m
                    </p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-4">Pomodoro Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="focusDuration">Focus Duration (minutes)</Label>
                      <Input 
                        id="focusDuration"
                        type="number"
                        value={settings.focusDuration}
                        onChange={(e) => handleSettingChange('focusDuration', parseInt(e.target.value))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="shortBreak">Short Break (minutes)</Label>
                      <Input 
                        id="shortBreak"
                        type="number"
                        value={settings.shortBreak}
                        onChange={(e) => handleSettingChange('shortBreak', parseInt(e.target.value))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="longBreak">Long Break (minutes)</Label>
                      <Input 
                        id="longBreak"
                        type="number"
                        value={settings.longBreak}
                        onChange={(e) => handleSettingChange('longBreak', parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                </div>

                <Button className="gradient-primary text-primary-foreground">
                  Save Targets
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Notification Preferences</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Daily Planning Reminder</div>
                    <div className="text-sm text-muted-foreground">Get notified to plan your day</div>
                  </div>
                  <Switch 
                    checked={settings.dailyReminder}
                    onCheckedChange={(checked) => handleSettingChange('dailyReminder', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Focus Session Breaks</div>
                    <div className="text-sm text-muted-foreground">Reminders for breaks during focus sessions</div>
                  </div>
                  <Switch 
                    checked={settings.focusBreaks}
                    onCheckedChange={(checked) => handleSettingChange('focusBreaks', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Weekly Progress Report</div>
                    <div className="text-sm text-muted-foreground">Weekly summary of your progress</div>
                  </div>
                  <Switch 
                    checked={settings.weeklyReport}
                    onCheckedChange={(checked) => handleSettingChange('weeklyReport', checked)}
                  />
                </div>

                <Button className="gradient-primary text-primary-foreground">
                  Save Notifications
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Appearance</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <Label>Theme</Label>
                  <div className="flex gap-2 mt-2">
                    <Button 
                      variant={settings.theme === 'light' ? 'default' : 'outline'}
                      onClick={() => handleSettingChange('theme', 'light')}
                    >
                      Light
                    </Button>
                    <Button 
                      variant={settings.theme === 'dark' ? 'default' : 'outline'}
                      onClick={() => handleSettingChange('theme', 'dark')}
                    >
                      Dark
                    </Button>
                    <Button 
                      variant={settings.theme === 'auto' ? 'default' : 'outline'}
                      onClick={() => handleSettingChange('theme', 'auto')}
                    >
                      Auto
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Accent Color</Label>
                  <div className="flex gap-2 mt-2">
                    <button 
                      className={`w-8 h-8 rounded-full bg-purple-500 border-2 ${settings.accentColor === 'purple' ? 'border-foreground' : 'border-transparent'}`}
                      onClick={() => handleSettingChange('accentColor', 'purple')}
                    />
                    <button 
                      className={`w-8 h-8 rounded-full bg-blue-500 border-2 ${settings.accentColor === 'blue' ? 'border-foreground' : 'border-transparent'}`}
                      onClick={() => handleSettingChange('accentColor', 'blue')}
                    />
                    <button 
                      className={`w-8 h-8 rounded-full bg-green-500 border-2 ${settings.accentColor === 'green' ? 'border-foreground' : 'border-transparent'}`}
                      onClick={() => handleSettingChange('accentColor', 'green')}
                    />
                    <button 
                      className={`w-8 h-8 rounded-full bg-red-500 border-2 ${settings.accentColor === 'red' ? 'border-foreground' : 'border-transparent'}`}
                      onClick={() => handleSettingChange('accentColor', 'red')}
                    />
                  </div>
                </div>

                <Button className="gradient-primary text-primary-foreground">
                  Save Appearance
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <SettingsIcon className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Data Management</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-4">Backup & Restore</h4>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="outline" onClick={exportData}>
                      <Download className="w-4 h-4 mr-2" />
                      Export Data
                    </Button>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Import Data
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Export your data as JSON or import from a backup file
                  </p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-4 text-destructive">Danger Zone</h4>
                  <div className="space-y-4">
                    <div className="border border-destructive/20 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-destructive">Clear All Data</div>
                          <div className="text-sm text-muted-foreground">
                            This will permanently delete all your tasks, sessions, and progress
                          </div>
                        </div>
                        <Button variant="destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Clear Data
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}