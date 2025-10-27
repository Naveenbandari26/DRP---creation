import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Cog, Save, RotateCcw } from 'lucide-react';

export default function AdminSystem() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure global system parameters and behavior
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset to Defaults
          </Button>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Basic system configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="app-name">Application Name</Label>
              <Input id="app-name" defaultValue="DPR Builder" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="support-email">Support Email</Label>
              <Input id="support-email" type="email" defaultValue="support@apmsmeonc.in" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="max-upload">Max Upload Size (MB)</Label>
              <Input id="max-upload" type="number" defaultValue="25" />
            </div>
          </CardContent>
        </Card>

        {/* Authentication Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
            <CardDescription>SSO and authentication configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable SSO</Label>
                <div className="text-sm text-muted-foreground">
                  Allow login via AP MSME ONE
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Require Email Verification</Label>
                <div className="text-sm text-muted-foreground">
                  Users must verify email before access
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="grid gap-2">
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <Input id="session-timeout" type="number" defaultValue="60" />
            </div>
          </CardContent>
        </Card>

        {/* DPR Settings */}
        <Card>
          <CardHeader>
            <CardTitle>DPR Configuration</CardTitle>
            <CardDescription>Project and document settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="auto-save">Auto-save Interval (seconds)</Label>
              <Input id="auto-save" type="number" defaultValue="30" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="draft-retention">Draft Retention Days</Label>
              <Input id="draft-retention" type="number" defaultValue="90" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Allow Offline Mode</Label>
                <div className="text-sm text-muted-foreground">
                  Enable PWA offline functionality
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* AI Settings */}
        <Card>
          <CardHeader>
            <CardTitle>AI & Voice</CardTitle>
            <CardDescription>AI model and voice configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="ai-model">AI Model</Label>
              <Input id="ai-model" defaultValue="gpt-4-turbo" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ai-temperature">AI Temperature</Label>
              <Input id="ai-temperature" type="number" step="0.1" defaultValue="0.7" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Voice Input</Label>
                <div className="text-sm text-muted-foreground">
                  Allow speech-to-text in chat
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Voice Output</Label>
                <div className="text-sm text-muted-foreground">
                  Text-to-speech for responses
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Email and push notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Send email updates to users
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>WhatsApp Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Send updates via WhatsApp Business
                </div>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
